import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FuncionService } from '../../services/funcion.service';
import { Funcion } from '../../model/funcion.model';
import { PeliculaCartelera } from '../../model/peliculacartelera.model';


@Component({
  selector: 'app-cartelera',
  imports: [CommonModule, FormsModule],
  templateUrl: './cartelera.component.html',
  styleUrl: './cartelera.component.css'
})
export class CarteleraComponent implements OnInit {

  funciones: Funcion[] = [];
  fechaSeleccionada: string = '';
  peliculasAgrupadas: PeliculaCartelera[] = [];

  constructor(private funcionService: FuncionService) { } 
  ngOnInit(): void {
  }


obtenerPoster(nombrePelicula: string): string {
  const poster: { [key: string]: string } = {
    'Titanic': '/posters/Titanic.jpg',
    'Interestelar': '/posters/Interestelar.jpg',
    'Pescador': '/posters/Pescador.jpg',
    'Spiderman': '/posters/Spiderman.jpg',
    'Pozos de Sangre': '/posters/Pozos.jpg',
    'Matilda': '/posters/Matilda.jpg',
    'El Irlandes': '/posters/El irlandes.jpg',
    'Blancanieves': '/posters/Blancanieves.jpg',
    'Frozen 1': '/posters/Frozen.jpg',
    'Frozen 2': '/posters/Frozen2.jpg',
    'Zootipia 1': '/posters/Zoo.jpg',
    'Luna de Avellaneda': '/posters/Luna.jpg',
    'El diablo viste a la moda': '/posters/Moda.jpg',
    'Bugonia': '/posters/Bugonia.jpg'
  };

  return poster[nombrePelicula] || '/posters/sin-poster.jpg';
}


  cargarFuncionesPorFecha() {  
    if(!this.fechaSeleccionada){
      this.funciones = [];
      this.peliculasAgrupadas = [];
      return; 
    }
    this.funcionService.obtenerFuncionesPorFecha(this.fechaSeleccionada).subscribe({
      next: (respuesta) =>{
        this.funciones = respuesta;
        this.agruparFunciones();
      },
      error: (error) => {
        console.error('Error al consultar las funciones por fecha:', error);
      }
    });
  }

  agruparFunciones():void {
    const agrupacion  = new Map<string, PeliculaCartelera>();
    this.funciones.forEach( funcion => {
      const pelicula = funcion.peliculaSalaCine.pelicula;
      const sala = funcion.peliculaSalaCine.sala;
      const clave = `${pelicula.idPelicula}-${sala.idSala}`;
      if(!agrupacion.has(clave)){
        agrupacion.set(clave, {
          idPelicula: pelicula.idPelicula,
          nombre: pelicula.nombre,
          sala: sala.nombre,
          horarios: []
        });
      }
      agrupacion.get(clave)?.horarios.push(
        {
          idFuncion: funcion.idFuncion,
          horaInicio: funcion.horaInicio,
        }
      );
    })
    this.peliculasAgrupadas = Array.from(agrupacion.values());
  }

  seleccionarHorario(idFuncion: number):void{
    console.log('Funcion seleccionada:', idFuncion)
  }

}
