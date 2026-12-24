import { Test, TestingModule } from '@nestjs/testing';
import { RapportJournalierService } from './rapport-journalier.service.js';

describe('RapportJournalierService', () => {
  let service: RapportJournalierService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RapportJournalierService],
    }).compile();

    service = module.get<RapportJournalierService>(RapportJournalierService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
