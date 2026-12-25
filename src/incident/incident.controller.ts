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
import { IncidentService } from './incident.service.js';
import { CreateIncidentDto } from './dto/create-incident.dto.js';
import { UpdateIncidentDto } from './dto/update-incident.dto.js';
import JwtGuard from '@auth/guards/jwt.guard.js';
import { RoleGuard } from '@auth/guards/role.guard.js';
import { Role } from '@user/enums/role.enums.js';
import { Roles } from '@auth/decorators/roles.decorators.js';
import { CloseIncidentDto } from './enums/incidentClose.enum.js';

@UseGuards(JwtGuard, RoleGuard)
@Controller('incident')
export class IncidentController {
  constructor(private readonly incidentService: IncidentService) {}
  @Roles(Role.CHEF_CHANTER, Role.CONDUCTEUR)
  @Post()
  create(@Body() createIncidentDto: CreateIncidentDto) {
    return this.incidentService.create(createIncidentDto);
  }

  @Get(':chantierId')
  findAll(@Param('chantierId') chantierId: string) {
    return this.incidentService.findAll(chantierId);
  }

  @Get()
  find() {
    return this.incidentService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.incidentService.findOne(id);
  }

  @Roles(Role.CONDUCTEUR, Role.ADMIN)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateIncidentDto: UpdateIncidentDto,
  ) {
    return this.incidentService.update(id, updateIncidentDto);
  }

  @Patch(":id/close")
  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  colse(@Param("id") id: string , @Body() closeIncidentDto: CloseIncidentDto){
    return this.incidentService.close(id, closeIncidentDto)
  }
  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.incidentService.remove(id);
  }
}
