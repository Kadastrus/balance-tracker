import {
  Body,
  Controller,
  InternalServerErrorException,
  Logger,
  Post,
} from '@nestjs/common';

import { DbService } from '../../database/db.service'
import { AuthSource } from '../auth/source.decorator';
import { BalanceDto } from '../dto/balance.dto'
import { WithdrawBodyDto } from '../dto/withdraw.dto'
import { ApiResponse, RequestSource } from '../types';

@Controller('balance')
export class BalanceController {
  constructor(
    protected readonly database: DbService,
    protected readonly logger: Logger,
  ) {}

  @Post('/withdraw')
  async withdraw(
    @AuthSource() source: RequestSource,
    @Body() body: WithdrawBodyDto,
  ): Promise<ApiResponse<BalanceDto>> {
    const { userId, amount } = body;

    try {
      const withdrawalResult = await this.database.withdraw(userId, amount);
      this.logger.debug(`Withdrawal result: ${JSON.stringify(withdrawalResult)}`);

      if (!withdrawalResult) {
        throw new Error('Could not create withdrawal');
      }

      const result = {
        userId,
        balance: 0,
      };

      return { result };
    } catch (error) {
      this.logger.error(`Withdrawal error: ${JSON.stringify({
        error: error.message,
        body,
      })}`);

      throw new InternalServerErrorException({
        error: 'internal_error',
        message: error?.message || 'Unknown error',
      });
    }
  }
}
