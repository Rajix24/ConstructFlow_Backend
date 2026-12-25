import { Module } from '@nestjs/common';
import { IncidentService } from './incident.service.js';
import { IncidentController } from './incident.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import {Incident,IncidentSchema} from '@incident/entities/incident.entity.js';
import { User, UserSchema } from '@user/entities/user.entity.js';
import { Chantier, ChantierSchema } from '@chantier/entities/chantier.entity.js';
import { AuthModule } from '@auth/auth.module.js';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: Incident.name, schema: IncidentSchema },
      {name:User.name, schema:UserSchema},
      {name: Chantier.name, schema:ChantierSchema}
    ]),
  ],
  controllers: [IncidentController],
  providers: [IncidentService],
})
export class IncidentModule {}
