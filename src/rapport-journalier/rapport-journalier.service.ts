import { Injectable } from '@nestjs/common';
import { CreateRapportJournalierDto } from './dto/create-rapport-journalier.dto.js';
import { UpdateRapportJournalierDto } from './dto/update-rapport-journalier.dto.js';

@Injectable()
export class RapportJournalierService {
  create(createRapportJournalierDto: CreateRapportJournalierDto) {
    return 'This action adds a new rapportJournalier';
  }

  findAll() {
    return `This action returns all rapportJournalier`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rapportJournalier`;
  }

  update(id: number, updateRapportJournalierDto: UpdateRapportJournalierDto) {
    return `This action updates a #${id} rapportJournalier`;
  }

  remove(id: number) {
    return `This action removes a #${id} rapportJournalier`;
  }
}
