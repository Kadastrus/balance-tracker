import { Global, Logger, Module } from '@nestjs/common';
import { DbService } from './db.service';

@Global()
@Module({
  imports: [],
  providers: [
    Logger,
    DbService,
  ],
  exports: [DbService],
})
export class DbModule {
}
