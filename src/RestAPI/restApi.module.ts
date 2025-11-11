import { Logger, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { LoggerMiddleware } from '../utils/logger.middleware'

import { AuthMiddleware } from './auth/auth.middleware';
import { BalanceController } from './controllers/balance.controller';

@Module({
  imports: [],
  providers: [
    Logger,
  ],
  controllers: [
    BalanceController,
  ],
})
export class RestApiModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(LoggerMiddleware, AuthMiddleware)
      .forRoutes('*');
  }
}
