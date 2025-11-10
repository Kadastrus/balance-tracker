import { Logger, Module } from '@nestjs/common';

import { AppService } from './app.service';
import { DbModule } from './database/db.module';
import { RestApiModule } from './RestAPI/restApi.module';
import { ConfigModule } from './utils/config.module'

@Module({
  imports: [
    ConfigModule,
    RestApiModule,
    DbModule,
  ],
  providers: [
    AppService,
    Logger,
  ],
})
export class AppModule {}
