import { Controller, Get } from '@nestjs/common';

// Ruta pública para comprobar que el servidor está encendido.
// Render la usa como "health check".
@Controller()
export class HealthController {
  @Get()
  getInicio() {
    return {
      app: 'AgriBest API',
      estado: 'ok',
    };
  }

  @Get('health')
  getHealth() {
    return { estado: 'ok' };
  }
}
