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
  UseGuards,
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
import { JwtAuthGuard } from './auth/jwt-auth.guard';

// Todas las rutas de este controlador requieren haber iniciado sesión.
// El frontend envía el token en el encabezado Authorization (ver frontend/src/api.ts).
@Controller()
@UseGuards(JwtAuthGuard)
export class AppController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly odoo: OdooService,
    private readonly ollama: OllamaService,
  ) {}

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
      modelo: process.env.OLLAMA_MODEL || 'llama3.2:3b',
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
      include: { producer: true, plantings: true },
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
      latitude?: number;
      longitude?: number;
      producerId: number;
    },
  ) {
    this.validarCoordenadas(body.latitude, body.longitude);

    return this.prisma.parcel.create({
      data: {
        name: body.name,
        area: body.area,
        irrigationType: body.irrigationType,
        soilType: body.soilType,
        location: body.location,
        latitude: body.latitude,
        longitude: body.longitude,
        producerId: body.producerId,
      },
    });
  }

  // Editar datos de la parcela (ubicación y coordenadas desde el Panel)
  @Put('parcels/:id')
  async updateParcel(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    const parcelId = this.validarId(id);
    await this.validarParcela(parcelId);

    const datos = this.soloCampos(body, [
      'name', 'area', 'irrigationType', 'soilType', 'location',
      'latitude', 'longitude',
    ]);

    this.validarCoordenadas(datos.latitude, datos.longitude);

    return this.prisma.parcel.update({
      where: { id: parcelId },
      data: datos,
      include: { producer: true, plantings: true },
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
    // Se incluyen la parcela (con su productor) y el cultivo
    // para mostrar los nombres en la pantalla sin más consultas.
    return this.prisma.diagnosis.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        parcel: { include: { producer: true } },
        planting: true,
      },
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
      severity?: string;
      parcelId: number;
      plantingId?: number;
    },
  ) {
    if (!body.problemDescription?.trim()) {
      throw new BadRequestException(
        'La descripción del problema es obligatoria.',
      );
    }

    await this.validarParcela(body.parcelId);
    this.validarSeveridad(body.severity);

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
        severity: body.severity ?? 'Media',
        parcelId: body.parcelId,
        plantingId: body.plantingId,
      },
      include: {
        parcel: { include: { producer: true } },
        planting: true,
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
      severity?: string;
      parcelId?: number;
      plantingId?: number | null;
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

    if (body.parcelId !== undefined) {
      await this.validarParcela(body.parcelId);
    }

    this.validarSeveridad(body.severity);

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
        severity: body.severity,
        parcelId: body.parcelId,
        plantingId: body.plantingId,
      },
      include: {
        parcel: { include: { producer: true } },
        planting: true,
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
      orderBy: { createdAt: 'desc' },
      include: AppController.incluirRecomendacion,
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
    await this.validarParcela(body.parcelId);

    return this.prisma.recommendation.create({
      include: AppController.incluirRecomendacion,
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
      orderBy: { applicationDate: 'desc' },
      include: AppController.incluirAplicacion,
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
    await this.validarParcela(body.parcelId);

    if (Number.isNaN(new Date(body.applicationDate).getTime())) {
      throw new BadRequestException('La fecha de aplicación no es válida.');
    }

    return this.prisma.application.create({
      include: AppController.incluirAplicacion,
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
      orderBy: { createdAt: 'desc' },
      include: AppController.incluirAlerta,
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
    await this.validarParcela(body.parcelId);

    if (!body.title?.trim() || !body.description?.trim()) {
      throw new BadRequestException(
        'El título y la descripción de la alerta son obligatorios.',
      );
    }

    this.validarSeveridad(body.severity);

    return this.prisma.alert.create({
      include: AppController.incluirAlerta,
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


  // =====================================
  // ACTUALIZAR Y ELIMINAR RECOMENDACIONES
  // =====================================

  @Put('recommendations/:id')
  async updateRecommendation(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    const recomendacionId = this.validarId(id);
    await this.existe('recommendation', recomendacionId);

    if (body.parcelId !== undefined) {
      await this.validarParcela(body.parcelId);
    }

    return this.prisma.recommendation.update({
      where: { id: recomendacionId },
      data: this.soloCampos(body, [
        'objective', 'product', 'technology', 'dose', 'timing',
        'applicationMethod', 'waterVolume', 'weatherConditions',
        'precautions', 'expectedResult', 'confidence', 'type',
        'status', 'parcelId', 'plantingId', 'diagnosisId',
      ], ['evaluationDate']),
      include: AppController.incluirRecomendacion,
    });
  }

  @Delete('recommendations/:id')
  async deleteRecommendation(@Param('id') id: string) {
    const recomendacionId = this.validarId(id);
    await this.existe('recommendation', recomendacionId);

    // Las aplicaciones ligadas se conservan, solo pierden la referencia.
    await this.prisma.application.updateMany({
      where: { recommendationId: recomendacionId },
      data: { recommendationId: null },
    });

    await this.prisma.recommendation.delete({
      where: { id: recomendacionId },
    });

    return { mensaje: 'Recomendación eliminada correctamente.' };
  }

  // =====================================
  // ACTUALIZAR Y ELIMINAR APLICACIONES
  // =====================================

  @Put('applications/:id')
  async updateApplication(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    const aplicacionId = this.validarId(id);
    await this.existe('application', aplicacionId);

    if (body.parcelId !== undefined) {
      await this.validarParcela(body.parcelId);
    }

    return this.prisma.application.update({
      where: { id: aplicacionId },
      data: this.soloCampos(body, [
        'product', 'dose', 'lot', 'volume', 'method',
        'weatherConditions', 'notes', 'completed', 'latitude',
        'longitude', 'parcelId', 'plantingId', 'recommendationId',
      ], ['applicationDate']),
      include: AppController.incluirAplicacion,
    });
  }

  @Delete('applications/:id')
  async deleteApplication(@Param('id') id: string) {
    const aplicacionId = this.validarId(id);
    await this.existe('application', aplicacionId);

    await this.prisma.application.delete({
      where: { id: aplicacionId },
    });

    return { mensaje: 'Aplicación eliminada correctamente.' };
  }

  // =====================================
  // ACTUALIZAR Y ELIMINAR ALERTAS
  // =====================================

  @Put('alerts/:id')
  async updateAlert(
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    const alertaId = this.validarId(id);
    await this.existe('alert', alertaId);

    if (body.severity !== undefined) {
      this.validarSeveridad(String(body.severity));
    }

    const datos = this.soloCampos(body, [
      'type', 'title', 'description', 'severity', 'action', 'status',
    ], ['resolvedAt']);

    // Al marcarla como resuelta se guarda la fecha automáticamente.
    if (body.status === 'resolved' && body.resolvedAt === undefined) {
      datos.resolvedAt = new Date();
    }

    return this.prisma.alert.update({
      where: { id: alertaId },
      data: datos,
      include: AppController.incluirAlerta,
    });
  }

  @Delete('alerts/:id')
  async deleteAlert(@Param('id') id: string) {
    const alertaId = this.validarId(id);
    await this.existe('alert', alertaId);

    await this.prisma.alert.delete({ where: { id: alertaId } });

    return { mensaje: 'Alerta eliminada correctamente.' };
  }

  // =====================================
  // RELACIONES QUE SE ENVÍAN AL FRONTEND
  // =====================================

  private static readonly incluirRecomendacion = {
    parcel: { include: { producer: true } },
    planting: true,
    diagnosis: true,
  };

  private static readonly incluirAplicacion = {
    parcel: { include: { producer: true } },
    planting: true,
    recommendation: true,
  };

  private static readonly incluirAlerta = {
    parcel: { include: { producer: true, plantings: true } },
  };

  private validarId(id: string) {
    const numero = Number(id);

    if (!Number.isInteger(numero) || numero <= 0) {
      throw new BadRequestException('Identificador no válido.');
    }

    return numero;
  }

  private async existe(
    modelo: 'recommendation' | 'application' | 'alert',
    id: number,
  ) {
    const registro =
      modelo === 'recommendation'
        ? await this.prisma.recommendation.findUnique({ where: { id } })
        : modelo === 'application'
          ? await this.prisma.application.findUnique({ where: { id } })
          : await this.prisma.alert.findUnique({ where: { id } });

    if (!registro) {
      throw new NotFoundException('El registro no existe.');
    }
  }

  // Copia solo los campos permitidos y convierte las fechas.
  private soloCampos(
    body: Record<string, unknown>,
    campos: string[],
    fechas: string[] = [],
  ) {
    const datos: Record<string, unknown> = {};

    for (const campo of campos) {
      if (body[campo] !== undefined) datos[campo] = body[campo];
    }

    for (const campo of fechas) {
      if (body[campo] === undefined) continue;

      if (body[campo] === null || body[campo] === '') {
        datos[campo] = null;
        continue;
      }

      const fecha = new Date(String(body[campo]));

      if (Number.isNaN(fecha.getTime())) {
        throw new BadRequestException(`La fecha ${campo} no es válida.`);
      }

      datos[campo] = fecha;
    }

    return datos;
  }

  // =====================================
  // VALIDACIONES COMPARTIDAS
  // =====================================

  private async validarParcela(parcelId: unknown) {
    const id = Number(parcelId);

    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('Selecciona una parcela válida.');
    }

    const parcela = await this.prisma.parcel.findUnique({
      where: { id },
    });

    if (!parcela) {
      throw new BadRequestException('La parcela seleccionada no existe.');
    }
  }

  private validarCoordenadas(latitud: unknown, longitud: unknown) {
    const revisar = (valor: unknown, limite: number, nombre: string) => {
      if (valor === undefined || valor === null) return;

      if (typeof valor !== 'number' || !Number.isFinite(valor) || Math.abs(valor) > limite) {
        throw new BadRequestException(`La ${nombre} no es válida.`);
      }
    };

    revisar(latitud, 90, 'latitud');
    revisar(longitud, 180, 'longitud');
  }

  private validarSeveridad(severidad?: string) {
    if (
      severidad !== undefined &&
      !['Baja', 'Media', 'Alta'].includes(severidad)
    ) {
      throw new BadRequestException(
        'La prioridad debe ser Baja, Media o Alta.',
      );
    }
  }
}