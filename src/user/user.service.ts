import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from '@user/entities/user.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcrypt from 'bcryptjs';
import { Role } from './enums/role.enums.js';
import { updateRoleDto } from './dto/update.role.dto.js';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly model: Model<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const password = await bcrypt.hash(createUserDto.password, 10);
    const user = await this.model.create({
      ...createUserDto,
      password,
      role: createUserDto.role ?? Role.CONDUCTEUR,
    });
    const { password: _password, ...safeUser } = user.toObject();
    return safeUser;
  }

  findAll() {
    return this.model.find().select('-password');
  }

  findOne(id: string) {
    return this.model.findById(id).select('-password');
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const updates = { ...updateUserDto };
    if (updates.password)
      updates.password = await bcrypt.hash(updates.password, 10);
    return this.model
      .findByIdAndUpdate(id, updates, { new: true, runValidators: true })
      .select('-password');
  }

  UpdateRole(id: string, updateRoleDto: updateRoleDto) {
    return this.model.findByIdAndUpdate(
      id,
      { role: updateRoleDto.role },
      {
        new: true,
        runValidators: true,
      },
    );
  }
  remove(id: string) {
    return this.model.findByIdAndDelete(id).select('-password');
  }
}
