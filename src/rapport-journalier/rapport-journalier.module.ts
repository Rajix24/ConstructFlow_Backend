import { Module } from '@nestjs/common';
import { RapportJournalierService } from './rapport-journalier.service.js';
import { RapportJournalierController } from './rapport-journalier.controller.js';

@Module({
  controllers: [RapportJournalierController],
  providers: [RapportJournalierService],
})
export class RapportJournalierModule {}
