import {HydratedDocument} from "mongoose"
import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose"
import { Role } from "@user/enums/role.enums.js"
// import {  Role  } from "@user/enums/role.enums.js"

export type UserDocument = HydratedDocument<User>

@Schema({timestamps:true})
export class User {

    @Prop({
        type:String,
        required:true,
    })
    
    firstName: string

    @Prop({
        type:String,
        required:true,
    })

    lastName: string


    @Prop({
        type:String,
        unique:true,
        required:true
    })
    email: string

    @Prop({
        required: false,
        type: String,
        enum: Object.values(Role),
        default: Role.CONDUCTEUR
    })
    role: Role

    @Prop({
        required:true,
        type:String,
    })
    password: string

}
export const UserSchema = SchemaFactory.createForClass(User)
