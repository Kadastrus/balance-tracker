import { Global, Module } from '@nestjs/common';
import { ConfigModule as ConfModule } from '@nestjs/config';

@Global()
@Module({
  imports: [
    ConfModule.forRoot({ isGlobal: true })
  ],
})
export class ConfigModule {}
