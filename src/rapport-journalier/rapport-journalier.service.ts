import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRapportJournalierDto } from './dto/create-rapport-journalier.dto.js';
import { UpdateRapportJournalierDto } from './dto/update-rapport-journalier.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { RapportJournalier } from './entities/rapport-journalier.entity.js';
import { Model } from 'mongoose';
import { ChantierModule } from '@chantier/chantier.module.js';
import { Chantier } from '@chantier/entities/chantier.entity.js';
import { CurrentUser } from '@auth/decorators/current.user.decorator.js';
import type { JwtPayload } from '@auth/dto/jwt-payload.dto.js';
import { ChantierEnums } from '@chantier/enums/chantier.enum.js';

@Injectable()
export class RapportJournalierService {
  constructor(
    @InjectModel(RapportJournalier.name)
    private readonly model: Model<RapportJournalier>,
    @InjectModel(Chantier.name) private readonly chantierModel: Model<Chantier>,
  ) {}



  async create(
    createRapportJournalierDto: CreateRapportJournalierDto,
    @CurrentUser() user: JwtPayload,
  ) {
    const chantier = await this.chantierModel.findById(
      createRapportJournalierDto.chantier,
    );
    if (!chantier) throw new NotFoundException('chantier not found ');
    if (chantier.chefChantier.toString() !== user.sub) {
      throw new ForbiddenException('you are not assign to this chantier');
    }

    if (chantier.statut === ChantierEnums.TERMINE) {
      throw new BadRequestException(
        'cannot create a report for a completed chantier',
      );
    }


    
    return this.model.create(createRapportJournalierDto);
  }



  findAll(chantierId: string) {
    return this.model.find({ chantier: chantierId });
  }


  findOne(id: string) {
    return this.model.findById(id);
  }

  update(id: string, updateRapportJournalierDto: UpdateRapportJournalierDto) {
    return this.model.findByIdAndUpdate(id, updateRapportJournalierDto);
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
