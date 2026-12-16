
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { join } from 'path';
import { mkdirSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
  );

  // =====================================
  // CONFIGURACIÓN CORS
  // =====================================

  app.enableCors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // =====================================
  // CARPETA PARA EVIDENCIAS
  // =====================================

  const carpetaEvidencias = join(
    process.cwd(),
    'uploads',
    'evidences',
  );

  mkdirSync(carpetaEvidencias, { recursive: true });

  // =====================================
  // CONSULTA DE IMÁGENES
  // =====================================

  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  // =====================================
  // INICIAR SERVIDOR
  // =====================================

  await app.listen(
    process.env.PORT ?? 3000,
    '0.0.0.0',
  );
}

bootstrap();
