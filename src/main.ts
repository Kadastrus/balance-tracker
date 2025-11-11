import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = app.get(Logger);
  const port = Number(process.env.PORT) || 3000;
  app.enableShutdownHooks();

  const swagger = new DocumentBuilder()
    .setTitle('Balance Tracker')
    .setVersion('1.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer')
    .build();
  const document = SwaggerModule.createDocument(app, swagger);
  SwaggerModule.setup('/', app, document);

  await app.listen(port);
  logger.log(
    `Web server is listening to ${await app.getUrl()}`,
  );
}

void bootstrap();
