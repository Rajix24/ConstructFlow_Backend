import { Test, TestingModule } from '@nestjs/testing';
import { RapportJournalierController } from './rapport-journalier.controller.js';
import { RapportJournalierService } from './rapport-journalier.service.js';

describe('RapportJournalierController', () => {
  let controller: RapportJournalierController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RapportJournalierController],
      providers: [RapportJournalierService],
    }).compile();

    controller = module.get<RapportJournalierController>(RapportJournalierController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
