import { HorarioCartelera } from "./horariocartelera.model";
export interface PeliculaCartelera {
    idPelicula: number;
    nombre: string;
    sala: string;
    horarios: HorarioCartelera[];
}