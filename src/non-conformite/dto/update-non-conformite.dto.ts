import { PartialType } from '@nestjs/mapped-types';
import { CreateNonConformiteDto } from './create-non-conformite.dto.js';

export class UpdateNonConformiteDto extends PartialType(CreateNonConformiteDto) {}
