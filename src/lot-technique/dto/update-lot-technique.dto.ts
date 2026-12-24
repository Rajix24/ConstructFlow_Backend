import { PartialType } from '@nestjs/mapped-types';
import { CreateLotTechniqueDto } from './create-lot-technique.dto.js';

export class UpdateLotTechniqueDto extends PartialType(CreateLotTechniqueDto) {}
