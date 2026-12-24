import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RapportJournalierService } from './rapport-journalier.service.js';
import { CreateRapportJournalierDto } from './dto/create-rapport-journalier.dto.js';
import { UpdateRapportJournalierDto } from './dto/update-rapport-journalier.dto.js';

@Controller('rapport-journalier')
export class RapportJournalierController {
  constructor(private readonly rapportJournalierService: RapportJournalierService) {}

  @Post()
  create(@Body() createRapportJournalierDto: CreateRapportJournalierDto) {
    return this.rapportJournalierService.create(createRapportJournalierDto);
  }

  @Get()
  findAll() {
    return this.rapportJournalierService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rapportJournalierService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRapportJournalierDto: UpdateRapportJournalierDto) {
    return this.rapportJournalierService.update(+id, updateRapportJournalierDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rapportJournalierService.remove(+id);
  }
}
