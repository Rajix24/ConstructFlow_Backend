import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { ChantierEnums } from '../enums/chantier.enum.js';
import { User } from '@user/entities/user.entity.js';

export type chantierDocument = HydratedDocument<Chantier>;

@Schema({ timestamps: true })
export class Chantier {
  @Prop({
    required: true,
    trim: true,
  })
  nom: string;

  @Prop({
    required: true,
    trim: true,
  })
  ville: string;

  @Prop({
    type: String,
    enum: ChantierEnums,
    default: ChantierEnums.PLANIFIE,
  })
  statut: ChantierEnums;


  @Prop({
    type:Types.ObjectId,
    required:true,
    ref: User.name,
    trim:true,
    default:null
  })
  chefChantier:Types.ObjectId

  @Prop({
    type:Types.ObjectId,
    required:true,
    ref: User.name,
    trim:true
  })
  conducteur:Types.ObjectId

  @Prop({
    required: true,
    type: Date,
  })
  dateDebut: Date;

  @Prop({
    required: true,
    type: Date,
  })
  dateFin: Date;
}
export const ChantierSchema = SchemaFactory.createForClass(Chantier);
