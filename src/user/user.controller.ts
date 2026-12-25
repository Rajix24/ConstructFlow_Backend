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
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import JwtGuard from '@auth/guards/jwt.guard.js';
import { RoleGuard } from '@auth/guards/role.guard.js';
import { Roles } from '@auth/decorators/roles.decorators.js';
import { Role } from './enums/role.enums.js';
import { updateRoleDto } from './dto/update.role.dto.js';

@Controller('user')
@UseGuards(RoleGuard)
@UseGuards(JwtGuard)
@Roles(Role.ADMIN)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Roles(Role.ADMIN, Role.CONDUCTEUR)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }
  @Roles(Role.CONDUCTEUR, Role.CHEF_CHANTER)
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Patch(':id/role')
  UpdateRole(@Param("id") id: string, @Body() updateRoleDto: updateRoleDto) {
    return this.userService.UpdateRole(id, updateRoleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
