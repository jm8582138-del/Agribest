
import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma.service';

type UserRole = 'agronomo' | 'agricultor';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(body: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) {
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password;
    const role = body.role;

    if (!name || !email || !password || !role) {
      throw new BadRequestException(
        'Nombre, correo, contraseña y tipo de usuario son obligatorios.',
      );
    }

    if (password.length < 8) {
      throw new BadRequestException(
        'La contraseña debe tener al menos 8 caracteres.',
      );
    }

    if (role !== 'agronomo' && role !== 'agricultor') {
      throw new BadRequestException('El tipo de usuario no es válido.');
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException(
        'Ya existe una cuenta registrada con ese correo.',
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    const token = await this.createToken(user);

    return {
      message: 'Cuenta creada correctamente.',
      token,
      user,
    };
  }

  async login(body: { email: string; password: string }) {
    const email = body.email?.trim().toLowerCase();
    const password = body.password;

    if (!email || !password) {
      throw new BadRequestException(
        'El correo y la contraseña son obligatorios.',
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Correo o contraseña incorrectos.');
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Correo o contraseña incorrectos.');
    }

    if (user.role !== 'agronomo' && user.role !== 'agricultor') {
      throw new UnauthorizedException(
        'La cuenta tiene un rol que no es compatible con AgriBest.',
      );
    }

    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as UserRole,
      createdAt: user.createdAt,
    };

    const token = await this.createToken(publicUser);

    return {
      message: 'Inicio de sesión correcto.',
      token,
      user: publicUser,
    };
  }

  private async createToken(user: {
    id: number;
    name: string;
    email: string;
    role: string;
  }) {
    return this.jwtService.signAsync({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  }
}
