import { PeliculaSalaCine } from './peliculasalacine.model';

export interface Funcion {
    idFuncion: number;
    idPeliculaSalaCine: number;
    fechaFuncion: string;
    horaInicio: string;
    estado: boolean;
    peliculaSalaCine: PeliculaSalaCine;
}