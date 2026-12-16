
import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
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
