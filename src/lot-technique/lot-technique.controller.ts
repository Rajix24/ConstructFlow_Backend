import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LotTechniqueService } from './lot-technique.service.js';
import { CreateLotTechniqueDto } from './dto/create-lot-technique.dto.js';
import { UpdateLotTechniqueDto } from './dto/update-lot-technique.dto.js';

@Controller('lot-technique')
export class LotTechniqueController {
  constructor(private readonly lotTechniqueService: LotTechniqueService) {}

  @Post()
  create(@Body() createLotTechniqueDto: CreateLotTechniqueDto) {
    return this.lotTechniqueService.create(createLotTechniqueDto);
  }

  @Get()
  findAll() {
    return this.lotTechniqueService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lotTechniqueService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLotTechniqueDto: UpdateLotTechniqueDto) {
    return this.lotTechniqueService.update(+id, updateLotTechniqueDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lotTechniqueService.remove(+id);
  }
}
