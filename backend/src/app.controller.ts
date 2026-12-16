
import {
  Body,
  BadRequestException,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join, basename } from 'path';
import { mkdirSync } from 'fs';
import { unlink } from 'fs/promises';
import { randomUUID } from 'crypto';

import { PrismaService } from './prisma.service';
import { OdooService } from './odoo.service';
import { OllamaService } from './ollama.service';

@Controller()
export class AppController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly odoo: OdooService,
    private readonly ollama: OllamaService,
  ) {}

  // INICIO
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  // INTELIGENCIA ARTIFICIAL
  @Post('ia/consultar')
  async consultarInteligenciaArtificial(
    @Body() body: { prompt?: string },
  ) {
    if (!body.prompt || !body.prompt.trim()) {
      throw new BadRequestException('Debes escribir una pregunta.');
    }

    const respuesta = await this.ollama.generarRespuesta(
      body.prompt.trim(),
    );

    return {
      modelo: 'llama3.2:3b',
      respuesta,
    };
  }

  // ODOO
  @Get('odoo/test')
  async testOdoo() {
    return this.odoo.testConnection();
  }

  @Get('odoo/contacts')
  async getOdooContacts(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.odoo.getContacts(
      limit === undefined ? 100 : Number(limit),
      offset === undefined ? 0 : Number(offset),
    );
  }

  // USERS
  @Get('users')
  async getUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: { id: 'asc' },
    });
  }

  // PRODUCERS
  @Get('producers')
  async getProducers() {
    return this.prisma.producer.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('producers')
  async createProducer(
    @Body() body: {
      name: string;
      phone?: string;
      email?: string;
    },
  ) {
    return this.prisma.producer.create({
      data: {
        name: body.name,
        phone: body.phone,
        email: body.email,
      },
    });
  }

  // PARCELS
  @Get('parcels')
  async getParcels() {
    return this.prisma.parcel.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('parcels')
  async createParcel(
    @Body() body: {
      name: string;
      area?: number;
      irrigationType?: string;
      soilType?: string;
      location?: string;
      producerId: number;
    },
  ) {
    return this.prisma.parcel.create({
      data: {
        name: body.name,
        area: body.area,
        irrigationType: body.irrigationType,
        soilType: body.soilType,
        location: body.location,
        producerId: body.producerId,
      },
    });
  }

  // PLANTINGS
  @Get('plantings')
  async getPlantings() {
    return this.prisma.planting.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('plantings')
  async createPlanting(
    @Body() body: {
      crop: string;
      variety?: string;
      plantingDate?: string;
      phenologicalStage?: string;
      parcelId: number;
    },
  ) {
    return this.prisma.planting.create({
      data: {
        crop: body.crop,
        variety: body.variety,
        plantingDate: body.plantingDate
          ? new Date(body.plantingDate)
          : undefined,
        phenologicalStage: body.phenologicalStage,
        parcelId: body.parcelId,
      },
    });
  }

  // FIELD EVIDENCES
  @Get('evidences')
  async getEvidences() {
    return this.prisma.fieldEvidence.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('evidences')
  async createEvidence(
    @Body() body: {
      mediaType: string;
      fileUrl: string;
      description?: string;
      capturedAt?: string;
      latitude?: number;
      longitude?: number;
      parcelId: number;
      plantingId?: number;
    },
  ) {
    return this.prisma.fieldEvidence.create({
      data: {
        mediaType: body.mediaType,
        fileUrl: body.fileUrl,
        description: body.description,
        capturedAt: body.capturedAt
          ? new Date(body.capturedAt)
          : undefined,
        latitude: body.latitude,
        longitude: body.longitude,
        parcelId: body.parcelId,
        plantingId: body.plantingId,
      },
    });
  }

  // SUBIR FOTOGRAFÍAS
  @Post('evidences/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, callback) => {
          const carpeta = join(
            process.cwd(),
            'uploads',
            'evidences',
          );
          mkdirSync(carpeta, { recursive: true });
          callback(null, carpeta);
        },
        filename: (req, file, callback) => {
          const extension = extname(file.originalname).toLowerCase();
          callback(
            null,
            `${Date.now()}-${randomUUID()}${extension}`,
          );
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        const permitidos = [
          'image/jpeg',
          'image/png',
          'image/webp',
        ];

        if (!permitidos.includes(file.mimetype)) {
          return callback(
            new BadRequestException(
              'Solo se permiten imágenes JPG, PNG o WEBP.',
            ),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  async uploadEvidence(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: {
      parcelId: string;
      description?: string;
      capturedAt?: string;
    },
  ) {
    if (!file) {
      throw new BadRequestException(
        'Debes seleccionar una fotografía.',
      );
    }

    const parcelId = Number(body.parcelId);

    if (!Number.isInteger(parcelId) || parcelId <= 0) {
      await unlink(file.path).catch(() => undefined);
      throw new BadRequestException(
        'Selecciona una parcela válida.',
      );
    }

    const parcela = await this.prisma.parcel.findUnique({
      where: { id: parcelId },
    });

    if (!parcela) {
      await unlink(file.path).catch(() => undefined);
      throw new BadRequestException(
        'La parcela seleccionada no existe.',
      );
    }

    if (
      body.capturedAt &&
      Number.isNaN(new Date(body.capturedAt).getTime())
    ) {
      await unlink(file.path).catch(() => undefined);
      throw new BadRequestException(
        'La fecha de captura no es válida.',
      );
    }

    try {
      const evidencia = await this.prisma.fieldEvidence.create({
        data: {
          mediaType: 'image',
          fileUrl: `/uploads/evidences/${file.filename}`,
          description: body.description?.trim() || undefined,
          capturedAt: body.capturedAt
            ? new Date(body.capturedAt)
            : undefined,
          parcelId,
        },
      });

      return {
        mensaje: 'Fotografía guardada correctamente.',
        evidencia,
      };
    } catch (error) {
      await unlink(file.path).catch(() => undefined);
      throw error;
    }
  }

  // REEMPLAZAR FOTOGRAFÍA
  @Put('evidences/:id/replace')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, callback) => {
          const carpeta = join(
            process.cwd(),
            'uploads',
            'evidences',
          );
          mkdirSync(carpeta, { recursive: true });
          callback(null, carpeta);
        },
        filename: (req, file, callback) => {
          const extension = extname(file.originalname).toLowerCase();
          callback(
            null,
            `${Date.now()}-${randomUUID()}${extension}`,
          );
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        const permitidos = [
          'image/jpeg',
          'image/png',
          'image/webp',
        ];

        if (!permitidos.includes(file.mimetype)) {
          return callback(
            new BadRequestException(
              'Solo se permiten imágenes JPG, PNG o WEBP.',
            ),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  async replaceEvidenceImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException(
        'Selecciona una fotografía nueva.',
      );
    }

    const evidenceId = Number(id);

    if (!Number.isInteger(evidenceId) || evidenceId <= 0) {
      await unlink(file.path).catch(() => undefined);
      throw new BadRequestException(
        'Identificador de evidencia no válido.',
      );
    }

    const evidencia = await this.prisma.fieldEvidence.findUnique({
      where: { id: evidenceId },
    });

    if (!evidencia) {
      await unlink(file.path).catch(() => undefined);
      throw new NotFoundException('La evidencia no existe.');
    }

    try {
      const actualizada = await this.prisma.fieldEvidence.update({
        where: { id: evidenceId },
        data: {
          mediaType: 'image',
          fileUrl: `/uploads/evidences/${file.filename}`,
        },
      });

      if (evidencia.fileUrl.startsWith('/uploads/evidences/')) {
        const nombreAnterior = basename(evidencia.fileUrl);
        const rutaAnterior = join(
          process.cwd(),
          'uploads',
          'evidences',
          nombreAnterior,
        );
        await unlink(rutaAnterior).catch(() => undefined);
      }

      return {
        mensaje: 'Fotografía reemplazada correctamente.',
        evidencia: actualizada,
      };
    } catch (error) {
      await unlink(file.path).catch(() => undefined);
      throw error;
    }
  }

  // DIAGNOSTICS
  @Get('diagnoses')
  async getDiagnoses() {
    return this.prisma.diagnosis.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('diagnoses')
  async createDiagnosis(
    @Body() body: {
      problemDescription: string;
      possibleCauses?: string;
      differentialDiagnosis?: string;
      missingInformation?: string;
      confidence?: number;
      requiresVisit?: boolean;
      requiresLabAnalysis?: boolean;
      status?: string;
      parcelId: number;
      plantingId?: number;
    },
  ) {
    if (!body.problemDescription?.trim()) {
      throw new BadRequestException(
        'La descripción del problema es obligatoria.',
      );
    }

    return this.prisma.diagnosis.create({
      data: {
        problemDescription: body.problemDescription.trim(),
        possibleCauses: body.possibleCauses,
        differentialDiagnosis: body.differentialDiagnosis,
        missingInformation: body.missingInformation,
        confidence: body.confidence,
        requiresVisit: body.requiresVisit ?? false,
        requiresLabAnalysis: body.requiresLabAnalysis ?? false,
        status: body.status ?? 'pending',
        parcelId: body.parcelId,
        plantingId: body.plantingId,
      },
    });
  }

  @Put('diagnoses/:id')
  async updateDiagnosis(
    @Param('id') id: string,
    @Body() body: {
      problemDescription?: string;
      possibleCauses?: string;
      differentialDiagnosis?: string;
      missingInformation?: string;
      confidence?: number;
      requiresVisit?: boolean;
      requiresLabAnalysis?: boolean;
      status?: string;
      parcelId?: number;
      plantingId?: number;
    },
  ) {
    const diagnosisId = Number(id);

    if (!Number.isInteger(diagnosisId) || diagnosisId <= 0) {
      throw new BadRequestException(
        'ID de diagnóstico no válido.',
      );
    }

    const existente = await this.prisma.diagnosis.findUnique({
      where: { id: diagnosisId },
    });

    if (!existente) {
      throw new NotFoundException(
        'El diagnóstico no existe.',
      );
    }

    if (
      body.problemDescription !== undefined &&
      !body.problemDescription.trim()
    ) {
      throw new BadRequestException(
        'La descripción no puede estar vacía.',
      );
    }

    return this.prisma.diagnosis.update({
      where: { id: diagnosisId },
      data: {
        problemDescription: body.problemDescription?.trim(),
        possibleCauses: body.possibleCauses,
        differentialDiagnosis: body.differentialDiagnosis,
        missingInformation: body.missingInformation,
        confidence: body.confidence,
        requiresVisit: body.requiresVisit,
        requiresLabAnalysis: body.requiresLabAnalysis,
        status: body.status,
        parcelId: body.parcelId,
        plantingId: body.plantingId,
      },
    });
  }

  @Delete('diagnoses/:id')
  async deleteDiagnosis(@Param('id') id: string) {
    const diagnosisId = Number(id);

    if (!Number.isInteger(diagnosisId) || diagnosisId <= 0) {
      throw new BadRequestException(
        'ID de diagnóstico no válido.',
      );
    }

    const existente = await this.prisma.diagnosis.findUnique({
      where: { id: diagnosisId },
    });

    if (!existente) {
      throw new NotFoundException(
        'El diagnóstico no existe.',
      );
    }

    await this.prisma.diagnosis.delete({
      where: { id: diagnosisId },
    });

    return {
      mensaje: 'Diagnóstico eliminado correctamente.',
    };
  }

  // RECOMMENDATIONS
  @Get('recommendations')
  async getRecommendations() {
    return this.prisma.recommendation.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('recommendations')
  async createRecommendation(
    @Body() body: {
      objective?: string;
      product?: string;
      technology?: string;
      dose?: string;
      timing?: string;
      applicationMethod?: string;
      waterVolume?: string;
      weatherConditions?: string;
      precautions?: string;
      expectedResult?: string;
      evaluationDate?: string;
      confidence?: number;
      type?: string;
      status?: string;
      parcelId: number;
      plantingId?: number;
      diagnosisId?: number;
    },
  ) {
    return this.prisma.recommendation.create({
      data: {
        objective: body.objective,
        product: body.product,
        technology: body.technology,
        dose: body.dose,
        timing: body.timing,
        applicationMethod: body.applicationMethod,
        waterVolume: body.waterVolume,
        weatherConditions: body.weatherConditions,
        precautions: body.precautions,
        expectedResult: body.expectedResult,
        evaluationDate: body.evaluationDate
          ? new Date(body.evaluationDate)
          : undefined,
        confidence: body.confidence,
        type: body.type,
        status: body.status ?? 'pending',
        parcelId: body.parcelId,
        plantingId: body.plantingId,
        diagnosisId: body.diagnosisId,
      },
    });
  }

  // APPLICATIONS
  @Get('applications')
  async getApplications() {
    return this.prisma.application.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('applications')
  async createApplication(
    @Body() body: {
      applicationDate: string;
      product?: string;
      dose?: string;
      lot?: string;
      volume?: string;
      method?: string;
      weatherConditions?: string;
      notes?: string;
      completed?: boolean;
      latitude?: number;
      longitude?: number;
      parcelId: number;
      plantingId?: number;
      recommendationId?: number;
    },
  ) {
    return this.prisma.application.create({
      data: {
        applicationDate: new Date(body.applicationDate),
        product: body.product,
        dose: body.dose,
        lot: body.lot,
        volume: body.volume,
        method: body.method,
        weatherConditions: body.weatherConditions,
        notes: body.notes,
        completed: body.completed ?? false,
        latitude: body.latitude,
        longitude: body.longitude,
        parcelId: body.parcelId,
        plantingId: body.plantingId,
        recommendationId: body.recommendationId,
      },
    });
  }

  // ALERTS
  @Get('alerts')
  async getAlerts() {
    return this.prisma.alert.findMany({
      orderBy: { id: 'asc' },
    });
  }

  @Post('alerts')
  async createAlert(
    @Body() body: {
      type: string;
      title: string;
      description: string;
      severity: string;
      action?: string;
      status?: string;
      resolvedAt?: string;
      parcelId: number;
    },
  ) {
    return this.prisma.alert.create({
      data: {
        type: body.type,
        title: body.title,
        description: body.description,
        severity: body.severity,
        action: body.action,
        status: body.status ?? 'pending',
        resolvedAt: body.resolvedAt
          ? new Date(body.resolvedAt)
          : undefined,
        parcelId: body.parcelId,
      },
    });
  }
}
