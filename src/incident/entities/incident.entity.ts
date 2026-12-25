
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Chantier } from '@chantier/entities/chantier.entity.js';
import { User } from '@user/entities/user.entity.js';
import  { IncidentStatus } from "@incident/enums/IncidentStatus.enum.js";
import  { IncidentSeverity } from '@incident/enums/IncidentSeverity.enum.js';


export type IncidentDocument = HydratedDocument<Incident>;

@Schema({ timestamps: true })
export class Incident {
  @Prop({ required: true, trim: true })
  titre: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({
    required: true,
    enum: IncidentSeverity,
  })
  gravite: IncidentSeverity;

  @Prop({
    required: true,
    enum: IncidentStatus,
    default: IncidentStatus.OUVERTE,
  })
  status: IncidentStatus;

  @Prop({ trim: true })
  commentaireCloture?: string;

  @Prop({
    type: Types.ObjectId,
    ref: Chantier.name,
    required: true,
  })
  chantier: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
  })
  declarant: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
  })
  cloturePar?: Types.ObjectId;

  @Prop()
  dateCloture?: Date;
}

export const IncidentSchema = SchemaFactory.createForClass(Incident);
