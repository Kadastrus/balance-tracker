import {
  Body,
  Controller,
  InternalServerErrorException,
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
  ) {}

  @Post('/withdraw')
  async withdraw(
    @AuthSource() source: RequestSource,
    @Body() body: WithdrawBodyDto,
  ): Promise<ApiResponse<BalanceDto>> {
    const { userId, amount } = body;

    try {
      const withdrawResult = await this.database.withdraw(userId, amount);
      console.log('withdrawResult', withdrawResult);

      if (!withdrawResult) {
        throw new Error('Could not create withdrawal');
      }

      const result = {
        userId,
        balance: 0,
      };

      return { result };
    } catch (error) {
      console.error('Withdraw:', {
        error,
        body,
      });

      throw new InternalServerErrorException({
        error: 'internal_error',
        message: error?.message || 'Unknown error',
      });
    }
  }
}
