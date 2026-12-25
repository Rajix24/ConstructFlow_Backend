
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Chantier } from '../../chantiers/schemas/chantier.schema';
import { User } from '../../users/schemas/user.schema';

export enum IncidentSeverity {
  FAIBLE = 'FAIBLE',
  MOYENNE = 'MOYENNE',
  CRITIQUE = 'CRITIQUE',
}

export enum IncidentStatus {
  OUVERTE = 'OUVERTE',
  EN_CORRECTION = 'EN_CORRECTION',
  CLOTUREE = 'CLOTUREE',
}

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
