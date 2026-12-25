import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RapportJournalierService } from './rapport-journalier.service.js';
import { CreateRapportJournalierDto } from './dto/create-rapport-journalier.dto.js';
import { UpdateRapportJournalierDto } from './dto/update-rapport-journalier.dto.js';
import JwtGuard from '@auth/guards/jwt.guard.js';
import { RoleGuard } from '@auth/guards/role.guard.js';
import { Roles } from '@auth/decorators/roles.decorators.js';
import { Role } from '@user/enums/role.enums.js';
import type { JwtPayload } from '@auth/dto/jwt-payload.dto.js';
import { CurrentUser } from '@auth/decorators/current.user.decorator.js';


@UseGuards(JwtGuard, RoleGuard)
@Controller('rapport-journalier')
export class RapportJournalierController {
  constructor(private readonly rapportJournalierService: RapportJournalierService) {}
  @Roles(Role.CHEF_CHANTER, Role.CONDUCTEUR)
  @Post()
  create(@Body() createRapportJournalierDto: CreateRapportJournalierDto, @CurrentUser() user:JwtPayload) {
    return this.rapportJournalierService.create(createRapportJournalierDto, user);
  }

  @Get(':chantierId')
  findAll(@Param("chantierId") chantierId:string) {
    return this.rapportJournalierService.findAll(chantierId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rapportJournalierService.findOne(id);
  }

  @Roles(Role.CHEF_CHANTER, Role.CONDUCTEUR)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRapportJournalierDto: UpdateRapportJournalierDto) {
    return this.rapportJournalierService.update(id, updateRapportJournalierDto);
  }

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rapportJournalierService.remove(id);
  }
  
}

