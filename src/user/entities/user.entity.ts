import {HydratedDocument} from "mongoose"
import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose"
import {  Role  } from "@user/enums/role.enums.js"

export type UserDocument = HydratedDocument<User>

@Schema({timestamps:true})
export class User {

    @Prop({
        type:String,
        required:true,
    })

    firstName:String

    @Prop({
        type:String,
        required:true,
    })

    lastName:String


    @Prop({
        type:String,
        unique:true,
        required:true
    })
    email:String

    @Prop({
        required: false,
        type:String,
        default: "admin"
    })
    role: String

    @Prop({
        required:true,
        type:String,
    })
    password:String

}
export const userSchema = SchemaFactory.createForClass(User)