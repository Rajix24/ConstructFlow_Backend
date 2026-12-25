import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateIncidentDto } from './dto/create-incident.dto.js';
import { UpdateIncidentDto } from './dto/update-incident.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Incident } from './entities/incident.entity.js';
import { JwtPayload } from '@auth/dto/jwt-payload.dto.js';
import { CloseIncidentDto } from './enums/incidentClose.enum.js';
import { IncidentStatus } from './enums/IncidentStatus.enum.js';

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
  async close(id:string, dto:CloseIncidentDto){
      const incident = await this.model.findById(id);
      if(!incident){
        throw new NotFoundException("incident not found")
      }
      incident.status = IncidentStatus.CLOTUREE;
      incident.commentaireCloture = dto.commentaireCloture;
      incident.save()
  }
  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
