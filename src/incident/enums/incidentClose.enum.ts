import {
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CloseIncidentDto {
  @IsString()
  @IsNotEmpty()
  commentaireCloture: string;
}