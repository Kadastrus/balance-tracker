import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Pool, PoolConfig } from 'pg';
import { BalanceDto } from '../RestAPI/dto/balance.dto';
import { HistoryDto } from '../RestAPI/dto/history.dto'
import { HistoryDbInterface } from '../RestAPI/types'

const SQL = {
  withdraw: `
    WITH debit_operation AS (
      UPDATE public.users
      SET balance = NULL
      WHERE id = $1::numeric
        AND balance >= $2::numeric
      RETURNING id, balance
    )
    INSERT INTO public.history (user_id, action, amount)
    SELECT id, 'withdrawal', -($2::numeric)
    FROM debit_operation
    WHERE EXISTS (SELECT 1 FROM debit_operation)
    RETURNING id, user_id, action, amount, ts;`,

  refreshBalance: `
    WITH user_balance AS (
      SELECT
        user_id,
        SUM(amount) as calculated_balance
      FROM public.history
      WHERE user_id = $1::numeric
      GROUP BY user_id
      )
    UPDATE public.users
    SET balance = user_balance.calculated_balance
    FROM user_balance
    WHERE users.id = user_balance.user_id
    RETURNING users.id, users.balance;`,
};

@Injectable()
export class DbService implements OnModuleInit {
  private client: Pool;
  private readonly clientConfig: PoolConfig;

  constructor(
    protected readonly logger: Logger,
  ) {
    this.clientConfig = {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: process.env.DB_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false,
      max: 10,
      idleTimeoutMillis: 10_000,
    };
  }

  async connect(): Promise<void> {
    let client = new Pool(this.clientConfig);

    try {
      client.on('error', (error) => {
        this.logger.error('Database error.', error?.message);
      });

      this.client = client;
    } catch (error) {
      this.logger.error('Database connection error.', error?.message);
      client = null;
    }
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.connect();
    } catch (err) {
      this.logger.error('Fatal to init database.', err?.message);
      throw new Error(`Fatal to init database. Message: ${JSON.stringify(err?.message)}`);
    }
  }

  async withdraw(userId: number, amount: number): Promise<HistoryDto> {
    try {
      const result = await this.client.query<HistoryDbInterface, [number, number]>(
        SQL.withdraw,
        [userId, amount],
      );

      return result.rows[0] ? new HistoryDto(result.rows[0]) : null;
    } catch (err) {
      this.logger.error('Error creating withdrawal', err);
      throw err;
    }
  }

  async refreshBalance(userId: number): Promise<BalanceDto> {
    try {
      const result = await this.client.query<BalanceDto, [number]>(
        SQL.refreshBalance,
        [userId],
      );

      return result.rows[0] || null;
    } catch (err) {
      this.logger.error('Error refreshing balance', err);
      throw err;
    }
  }
}
