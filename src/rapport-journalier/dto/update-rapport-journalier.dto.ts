import { PartialType } from '@nestjs/mapped-types';
import { CreateRapportJournalierDto } from './create-rapport-journalier.dto.js';

export class UpdateRapportJournalierDto extends PartialType(CreateRapportJournalierDto) {}
