import { Test, TestingModule } from '@nestjs/testing';
import { LotTechniqueController } from './lot-technique.controller.js';
import { LotTechniqueService } from './lot-technique.service.js';

describe('LotTechniqueController', () => {
  let controller: LotTechniqueController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LotTechniqueController],
      providers: [LotTechniqueService],
    }).compile();

    controller = module.get<LotTechniqueController>(LotTechniqueController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
