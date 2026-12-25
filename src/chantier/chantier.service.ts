import { Injectable } from '@nestjs/common';
import { CreateChantierDto } from './dto/create-chantier.dto.js';
import { UpdateChantierDto } from './dto/update-chantier.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Chantier } from './entities/chantier.entity.js';
import { Model } from 'mongoose';

@Injectable()
export class ChantierService {
  constructor(@InjectModel(Chantier.name) private readonly model: Model<Chantier>){}
  create(createChantierDto: CreateChantierDto) {
    return this.model.create(createChantierDto)
  }

  findAll() {
    return this.model.find();
  }

  findOne(id: string) {
    return this.model.findById(id);
  }

  update(id: string, updateChantierDto: UpdateChantierDto) {
    return this.model.findByIdAndUpdate(id, updateChantierDto);
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
