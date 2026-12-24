import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ChantierService } from './chantier.service.js';
import { CreateChantierDto } from './dto/create-chantier.dto.js';
import { UpdateChantierDto } from './dto/update-chantier.dto.js';

@Controller('chantier')
export class ChantierController {
  constructor(private readonly chantierService: ChantierService) {}

  @Post()
  create(@Body() createChantierDto: CreateChantierDto) {
    return this.chantierService.create(createChantierDto);
  }

  @Get()
  findAll() {
    return this.chantierService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.chantierService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateChantierDto: UpdateChantierDto) {
    return this.chantierService.update(+id, updateChantierDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chantierService.remove(+id);
  }
}
