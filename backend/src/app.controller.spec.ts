import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let healthController: HealthController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    healthController = app.get<HealthController>(HealthController);
  });

  it('responde que la API está en línea', () => {
    expect(healthController.getInicio()).toEqual({
      app: 'AgriBest API',
      estado: 'ok',
    });
  });
});
