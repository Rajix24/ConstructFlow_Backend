import { Chantier } from '@chantier/entities/chantier.entity.js';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';

export type LotTechniqueDocument = HydratedDocument<LotTechnique>;

@Schema({ timestamps: true })
export class LotTechnique {
  @Prop({ required: true, trim: true })
  nom: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true, min: 0 })
  budgetPrevu: number;

  @Prop({
    required: true,
    min: 0,
    max: 100,
    default: 0,
  })
  avancement: number;

  @Prop({
    type: Types.ObjectId,
    ref: Chantier.name,
    required: true,
  })
  chantier: Types.ObjectId;
}

export const LotTechniqueSchema = SchemaFactory.createForClass(LotTechnique);
