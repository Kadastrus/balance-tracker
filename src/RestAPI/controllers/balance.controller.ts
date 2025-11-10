import {
  Body,
  Controller,
  InternalServerErrorException,
  Post,
} from '@nestjs/common';

import { AuthSource } from '../auth/source.decorator';
import { BalanceDto } from '../dto/balance.dto'
import { WithdrawBodyDto } from '../dto/withdraw.dto'
import { ApiResponse, RequestSource } from '../types';

@Controller('balance')
export class BalanceController {
  @Post('/withdraw')
  async withdraw(
    @AuthSource() source: RequestSource,
    @Body() body: WithdrawBodyDto,
  ): Promise<ApiResponse<BalanceDto>> {
    const { userId, amount } = body;

    try {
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
