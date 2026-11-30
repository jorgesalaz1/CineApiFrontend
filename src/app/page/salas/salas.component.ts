import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PeliculasService } from '../../services/peliculas.service';


@Component({
  selector: 'app-salas',
  imports: [FormsModule, CommonModule],
  templateUrl: './salas.component.html',
  styleUrl: './salas.component.css'
})
export class SalasComponent {

  nombreSala: string = "";
  resultadoBusqueda: string ="";
  cargando: boolean = false;
  mensajeError: string = "";

  constructor(private peliculaService: PeliculasService){}

  buscarSalaPorNombre(): void{
    if(!this.nombreSala.trim()){
      this.mensajeError = "Ingrese el nombre de la sala";
      this.resultadoBusqueda = "";
      return;
    }

    this.cargando =  true;
    this.mensajeError ="";
    this.resultadoBusqueda = "";

    this.peliculaService.buscarSalaPorNombre(this.nombreSala.trim()).subscribe({
      next:(respuesta) =>{
        this.resultadoBusqueda = respuesta;
        this.cargando = false;
      }, 
      error:(err) =>{
        console.error('Error al buscar la sala:', err);
        this.mensajeError = 'No se encontró la sala o ocurrió un error en la consulta.';
        this.cargando = false;
      }
    })
  }

}
