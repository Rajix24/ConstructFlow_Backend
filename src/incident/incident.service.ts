import { Injectable } from '@nestjs/common';
import { CreateIncidentDto } from './dto/create-incident.dto.js';
import { UpdateIncidentDto } from './dto/update-incident.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Incident } from './entities/incident.entity.js';
import { JwtPayload } from '@auth/dto/jwt-payload.dto.js';

@Injectable()
export class IncidentService {
  constructor(
    @InjectModel(Incident.name) private readonly model: Model<Incident>,
  ) {}
  create(createIncidentDto: CreateIncidentDto) {
    return this.model.create(createIncidentDto);
  }

  findAll(chantierId:string) {
    return this.model.find({chantier:chantierId});
  }
  getAll(){
    return this.model.find()
  }
  findOne(id: string) {
    return this.model.findById(id);
  }

  update(id: string, updateIncidentDto: UpdateIncidentDto) {
    return this.model.findByIdAndUpdate(id, updateIncidentDto);
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
