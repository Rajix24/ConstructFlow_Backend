
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsMongoId,
  IsDate,
  Min,
  Max,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateRapportJournalierDto {
    
  @Type(() => Date)
  @IsDate()
  date: Date;

  @IsString()
  @IsNotEmpty()
  meteo: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  effectif: number;

  @IsOptional()
  @IsString()
  commentaire?: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  avancementConstate: number;

  @IsMongoId()
  chantier: string;

}
