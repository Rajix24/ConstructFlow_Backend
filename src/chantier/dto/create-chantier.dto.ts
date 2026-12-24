import { ChantierEnums } from "../enums/chantier.enum.js";

export class CreateChantierDto {
    nom:string;
    ville:string;
    status:ChantierEnums;
    dateDebut:Date;
    dateFin:Date
}
