
import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { HealthController } from './health.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { OdooService } from './odoo.service';
import { OllamaService } from './ollama.service';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    AuthModule,
  ],
  controllers: [
    HealthController,
    AppController,
  ],
  providers: [
    AppService,
    PrismaService,
    OdooService,
    OllamaService,
  ],
})
export class AppModule {}
