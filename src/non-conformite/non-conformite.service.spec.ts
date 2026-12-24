import { Test, TestingModule } from '@nestjs/testing';
import { NonConformiteService } from './non-conformite.service.js';

describe('NonConformiteService', () => {
  let service: NonConformiteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NonConformiteService],
    }).compile();

    service = module.get<NonConformiteService>(NonConformiteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
