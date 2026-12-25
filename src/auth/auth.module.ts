import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtSignOptions } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import {PassportModule} from "@nestjs/passport"
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { User,  UserSchema } from '@user/entities/user.entity.js';
import JwtGuard from './guards/jwt.guard.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { RoleGuard } from './guards/role.guard.js';
import { LocalStrategy } from './strategies/local.strategy.js';
import { LocalGuard } from './guards/local.guard.js';
import { UserModule } from '@user/user.module.js';


@Module({
    imports: [
        ConfigModule,
        PassportModule.register({defaultStrategy: 'jwt'}),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config :ConfigService) =>{
                return{
                    secret:config.get<string>('JWT_SECRET'),
                    signOptions:{
                        expiresIn:config.get<JwtSignOptions['expiresIn']>('JWT_EXPIRES'),
                    },
                };
            },
        }),
        MongooseModule.forFeature([{name:User.name, schema:UserSchema}])
    ],
    providers: [AuthService, JwtGuard, JwtStrategy, RoleGuard, LocalStrategy, LocalGuard],
    controllers: [AuthController],
    exports: [AuthService, JwtGuard, RoleGuard]
})
export class AuthModule {}
