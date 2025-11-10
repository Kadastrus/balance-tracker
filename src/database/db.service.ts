import { Injectable, OnModuleInit } from '@nestjs/common';
import { Pool, PoolConfig } from 'pg';

@Injectable()
export class DbService implements OnModuleInit {
  private client: Pool;
  private readonly clientConfig: PoolConfig;

  constructor(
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

  onModuleInit(): void {}
}
