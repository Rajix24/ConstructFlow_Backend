import { Role } from '@user/enums/role.enums.js';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class updateRoleDto {
  @IsEnum(Role)
  @IsString()
  @IsNotEmpty()
  role: Role;
}
