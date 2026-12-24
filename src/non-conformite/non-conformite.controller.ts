import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NonConformiteService } from './non-conformite.service.js';
import { CreateNonConformiteDto } from './dto/create-non-conformite.dto.js';
import { UpdateNonConformiteDto } from './dto/update-non-conformite.dto.js';

@Controller('non-conformite')
export class NonConformiteController {
  constructor(private readonly nonConformiteService: NonConformiteService) {}

  @Post()
  create(@Body() createNonConformiteDto: CreateNonConformiteDto) {
    return this.nonConformiteService.create(createNonConformiteDto);
  }

  @Get()
  findAll() {
    return this.nonConformiteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nonConformiteService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNonConformiteDto: UpdateNonConformiteDto) {
    return this.nonConformiteService.update(+id, updateNonConformiteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nonConformiteService.remove(+id);
  }
}
