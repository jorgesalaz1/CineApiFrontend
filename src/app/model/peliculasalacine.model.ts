import { Pelicula } from './pelicula.model';
import { Sala } from './sala.model';

export interface PeliculaSalaCine {
    idPeliculaSalaCine: number;
    idSalaCine: number;
    fechaPub: string;
    fechaFin: string;
    idPelicula: number;
    sala: Sala;
    pelicula: Pelicula;
}