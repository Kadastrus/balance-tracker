import {
  Body,
  Controller,
  InternalServerErrorException,
  Logger,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger'

import { DbService } from '../../database/db.service'
import { Roles, RolesGuard } from '../auth/roles.guard';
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
  @ApiOperation({ summary: 'Withdraw funds from user balance' })
  @Roles(RequestSource.fullAccess)
  @UseGuards(RolesGuard)
  async withdraw(
    @AuthSource() source: RequestSource,
    @Body() body: WithdrawBodyDto,
  ): Promise<ApiResponse<BalanceDto>> {
    try {
      const { userId, amount } = new WithdrawBodyDto(body);

      const withdrawalResult = await this.database.withdraw(userId, amount);
      this.logger.debug(`Withdrawal result: ${JSON.stringify(withdrawalResult)}`);

      if (!withdrawalResult) {
        throw new Error('Could not create withdrawal');
      }

      const refreshBalanceResult = await this.database.refreshBalance(userId);
      this.logger.debug(`Refresh balance result: ${JSON.stringify(refreshBalanceResult)}`);

      if (!refreshBalanceResult) {
        throw new Error('Could not refresh balance');
      }

      const result = {
        userId,
        balance: refreshBalanceResult.balance,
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
