import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '@user/entities/user.entity.js';
import { Model } from 'mongoose';
import { LoginDto } from './dto/Login.dto.js';
import bcrypt from 'bcryptjs';
import { SignUpDto } from './dto/SignUp.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private UserModel: Model<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}
  async validateUser(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.UserModel.findOne({ email: email });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const passwordMatch = await bcrypt.compare(
      password,
      user.password.toString(),
    );
    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = await this.jwtService.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      {
        secret: this.configService.get<string>('JWT_SECRET'),
      },
    );

    return { token };
  }

  async signUp(signUpDto: SignUpDto) {
    const { firstName, lastName, email, password } = signUpDto;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.UserModel.create({
      firstName,
      lastName,
      email,
      password: passwordHash,
    });

    const token = await this.jwtService.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: this.configService.getOrThrow<number>(
          'JWT_EXPIRES',
        ) as number,
      },
    );
    return { token };
  }
}
