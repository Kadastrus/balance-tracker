import { Logger, Module } from '@nestjs/common';

import { AppService } from './app.service';
import { RestApiModule } from './RestAPI/restApi.module'

@Module({
  imports: [
    RestApiModule,
  ],
  providers: [
    AppService,
    Logger,
  ],
})
export class AppModule {}
