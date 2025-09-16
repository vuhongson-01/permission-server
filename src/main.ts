import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { corsConfig } from './config/cors.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS with wildcard configuration
  app.enableCors(corsConfig);

  const port = process.env.APP_PORT ?? 3000;
  console.log('Server listening on port ', port);
  await app.listen(port);
}
bootstrap();
