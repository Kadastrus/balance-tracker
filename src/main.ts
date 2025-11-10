import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = app.get(Logger);
  const port = Number(process.env.PORT) || 3000;
  app.enableShutdownHooks();

  await app.listen(port);
  logger.log(
    `Web server is listening to ${await app.getUrl()}`,
  );
}

void bootstrap();
