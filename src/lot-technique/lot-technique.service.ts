import { Injectable } from '@nestjs/common';
import { CreateLotTechniqueDto } from './dto/create-lot-technique.dto.js';
import { UpdateLotTechniqueDto } from './dto/update-lot-technique.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { LotTechnique } from './entities/lot-technique.entity.js';
import { Model } from 'mongoose';

@Injectable()
export class LotTechniqueService {
  constructor(@InjectModel(LotTechnique.name) private readonly model: Model<LotTechnique>){}
  create(createLotTechniqueDto: CreateLotTechniqueDto) {
    return this.model.create(createLotTechniqueDto);
  }

  findAll() {
    return this.model.find();
  }

  findOne(id: string) {
    return this.model.findById(id);
  }

  update(id: string, updateLotTechniqueDto: UpdateLotTechniqueDto) {
    return this.model.findByIdAndUpdate(id, updateLotTechniqueDto);
  }
  getLotsChantier(chantierId:string){
      return this.model.find({
        chantier:chantierId
      }).populate("chantier")
  }
  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
