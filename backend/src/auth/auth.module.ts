
import 'dotenv/config';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from './jwt-auth.guard';

// La clave local solo sirve en tu computadora. En el servidor (NODE_ENV=production)
// es obligatorio definir JWT_SECRET, porque la clave local es pública en GitHub
// y cualquiera podría fabricar sesiones válidas con ella.
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret && process.env.NODE_ENV === 'production') {
  throw new Error('Falta la variable de entorno JWT_SECRET.');
}

@Module({
  imports: [
    JwtModule.register({
      secret: jwtSecret || 'agribest_clave_local_2026_segura',
      signOptions: {
        expiresIn: '1d',
      },
    }),
  ],

  controllers: [
    AuthController,
  ],

  providers: [
    AuthService,
    PrismaService,
    JwtAuthGuard,
  ],

  exports: [
    AuthService,
    JwtModule,
    JwtAuthGuard,
  ],
})
export class AuthModule {}
