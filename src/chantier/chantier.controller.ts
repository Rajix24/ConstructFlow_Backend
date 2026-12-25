import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ChantierService } from './chantier.service.js';
import { CreateChantierDto } from './dto/create-chantier.dto.js';
import { UpdateChantierDto } from './dto/update-chantier.dto.js';
import JwtGuard from '@auth/guards/jwt.guard.js';
import { RoleGuard } from '@auth/guards/role.guard.js';
import { Roles } from '@auth/decorators/roles.decorators.js';
import { Role } from '@user/enums/role.enums.js';
import type { AssignChefToChantierDto } from './dto/assign.chef.to.chantier.dto.js';
import type { JwtPayload } from '@auth/dto/jwt-payload.dto.js';
import { CurrentUser } from '@auth/decorators/current.user.decorator.js';


@UseGuards( JwtGuard, RoleGuard)
@Controller('chantier')
export class ChantierController {
  constructor(private readonly chantierService: ChantierService) {}

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Post()
  create(@Body() createChantierDto: CreateChantierDto) {
    return this.chantierService.create(createChantierDto);
  }

  @Get()
  findAll() {
    return this.chantierService.findAll();
  }


  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Get(':id')
  findOne(@Param('id') id: string,@CurrentUser() user: JwtPayload) {
    return this.chantierService.findOne(id, user);
  }

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Patch(':id/assign')
  assignToChef(@Param("id") id: string,@Body() assignChefToChantier:AssignChefToChantierDto ){
    return this.chantierService.assign(id, assignChefToChantier)
  }


  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateChantierDto: UpdateChantierDto) {
    return this.chantierService.update(id, updateChantierDto);
  }

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.chantierService.remove(id);
  }

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Get(":chantierId/Avancement")
  calculateAvancement(@Param("chantierId") chantierId :string){
    return this.chantierService.calculateAvancement(chantierId)
  }

}
