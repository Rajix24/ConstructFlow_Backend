import { Injectable } from '@nestjs/common';
import { CreateNonConformiteDto } from './dto/create-non-conformite.dto.js';
import { UpdateNonConformiteDto } from './dto/update-non-conformite.dto.js';

@Injectable()
export class NonConformiteService {
  create(createNonConformiteDto: CreateNonConformiteDto) {
    return 'This action adds a new nonConformite';
  }

  findAll() {
    return `This action returns all nonConformite`;
  }

  findOne(id: number) {
    return `This action returns a #${id} nonConformite`;
  }

  update(id: number, updateNonConformiteDto: UpdateNonConformiteDto) {
    return `This action updates a #${id} nonConformite`;
  }

  remove(id: number) {
    return `This action removes a #${id} nonConformite`;
  }
}
