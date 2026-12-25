import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsMongoId,
  IsOptional,
  MaxLength,
} from 'class-validator';

import { IncidentSeverity } from '../enums/IncidentSeverity.enum.js';
export class CreateIncidentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titre: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(IncidentSeverity)
  gravite: IncidentSeverity;

  @IsMongoId()
  chantier: string;

  @IsOptional()
  @IsString()
  commentaireCloture?: string;
}
