import { Module } from '@nestjs/common';
import { IncidentService } from './incident.service.js';
import { IncidentController } from './incident.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Incident, IncidentSchema } from '@incident/entities/incident.entity.js';

@Module({
  imports: [MongooseModule.forFeature([{name:Incident.name, schema:IncidentSchema}])],
  controllers: [IncidentController],
  providers: [IncidentService],
})
export class IncidentModule {}
