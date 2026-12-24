import { Injectable } from '@nestjs/common';
import { CreateLotTechniqueDto } from './dto/create-lot-technique.dto.js';
import { UpdateLotTechniqueDto } from './dto/update-lot-technique.dto.js';

@Injectable()
export class LotTechniqueService {
  create(createLotTechniqueDto: CreateLotTechniqueDto) {
    return 'This action adds a new lotTechnique';
  }

  findAll() {
    return `This action returns all lotTechnique`;
  }

  findOne(id: number) {
    return `This action returns a #${id} lotTechnique`;
  }

  update(id: number, updateLotTechniqueDto: UpdateLotTechniqueDto) {
    return `This action updates a #${id} lotTechnique`;
  }

  remove(id: number) {
    return `This action removes a #${id} lotTechnique`;
  }
}
