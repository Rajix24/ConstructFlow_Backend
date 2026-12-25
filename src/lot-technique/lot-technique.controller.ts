import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { LotTechniqueService } from './lot-technique.service.js';
import { CreateLotTechniqueDto } from './dto/create-lot-technique.dto.js';
import { UpdateLotTechniqueDto } from './dto/update-lot-technique.dto.js';
import { JwtStrategy } from '@auth/strategies/jwt.strategy.js';
import { RoleGuard } from '@auth/guards/role.guard.js';
import { Roles } from '@auth/decorators/roles.decorators.js';
import { Role } from '@user/enums/role.enums.js';
@UseGuards(JwtStrategy, RoleGuard)
@Controller('lot-technique')
export class LotTechniqueController {
  constructor(private readonly lotTechniqueService: LotTechniqueService) {}
  @Roles(Role.ADMIN, Role.CONDUCTEUR)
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
    return this.lotTechniqueService.findOne(id);
  }


  @Get(":chantierId")
  getLotsChantier(@Param("chantierId") chantierId:string){
    return this.lotTechniqueService.getLotsChantier(chantierId)
  }

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLotTechniqueDto: UpdateLotTechniqueDto,
  ) {
    return this.lotTechniqueService.update(id, updateLotTechniqueDto);
  }
  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lotTechniqueService.remove(id);
  }
}
