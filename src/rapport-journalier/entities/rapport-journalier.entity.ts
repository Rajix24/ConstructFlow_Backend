import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Chantier } from '@chantier/entities/chantier.entity.js';
import { User } from '@user/entities/user.entity.js';

export type RapportDocument = HydratedDocument<RapportJournalier>;

@Schema({ timestamps: true })
export class RapportJournalier {
  @Prop({ required: true })
  date: Date;

  @Prop({ required: true, trim: true })
  meteo: string;

  @Prop({ required: true, min: 0 })
  effectif: number;

  @Prop({ trim: true })
  commentaire?: string;

  @Prop({ required: true, min: 0, max: 100 })
  avancementConstate: number;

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
  auteur: Types.ObjectId;
}

export const RapportSchema = SchemaFactory.createForClass(RapportJournalier);
