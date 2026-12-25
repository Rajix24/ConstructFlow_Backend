import { Injectable } from '@nestjs/common';
import { CreateRapportJournalierDto } from './dto/create-rapport-journalier.dto.js';
import { UpdateRapportJournalierDto } from './dto/update-rapport-journalier.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { RapportJournalier } from './entities/rapport-journalier.entity.js';
import { Model } from 'mongoose';

@Injectable()
export class RapportJournalierService {
  constructor(@InjectModel(RapportJournalier.name) private readonly model:Model<RapportJournalier>){}
  create(createRapportJournalierDto: CreateRapportJournalierDto) {
    return this.model.create(createRapportJournalierDto);
  }

  findAll(chantierId:string) {
    return this.model.find({chantier:chantierId});
  }

  findOne(id: string) {
    return  this.model.findById(id);
  }

  update(id: string, updateRapportJournalierDto: UpdateRapportJournalierDto) {
    return this.model.findByIdAndUpdate(id, updateRapportJournalierDto);
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
