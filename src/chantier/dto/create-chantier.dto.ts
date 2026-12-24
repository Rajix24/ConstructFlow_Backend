import { IsDateString, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { ChantierEnums } from "../enums/chantier.enum.js";

export class CreateChantierDto {
    @IsString()
    @IsNotEmpty()
    nom:string;

    @IsString()
    @IsNotEmpty()
    ville:string;

    @IsEnum(ChantierEnums)
    status:ChantierEnums;

    @IsDateString()
    dateDebut:Date;

    @IsDateString()
    dateFin:Date
}
