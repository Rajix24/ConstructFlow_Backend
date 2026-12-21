import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtSignOptions } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import {PassportModule} from "@nestjs/passport"
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UserSchema } from '@user/entities/user.entity.js';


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
        MongooseModule.forFeature([{name:"User", schema:UserSchema}])
    ],
    providers: [AuthService],
    controllers: [AuthController],
    exports: [AuthService]
})
export class AuthModule {}
