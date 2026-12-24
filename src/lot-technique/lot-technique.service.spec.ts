import { Test, TestingModule } from '@nestjs/testing';
import { LotTechniqueService } from './lot-technique.service.js';

describe('LotTechniqueService', () => {
  let service: LotTechniqueService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LotTechniqueService],
    }).compile();

    service = module.get<LotTechniqueService>(LotTechniqueService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
