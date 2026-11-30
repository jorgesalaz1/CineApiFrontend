import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculaFecha } from '../../model/peliculafecha.model';
import { ActivatedRoute } from '@angular/router';
import { PeliculasService } from '../../services/peliculas.service';


@Component({
  selector: 'app-tablapeliculafecha',
  imports: [CommonModule],
  templateUrl: './tablapeliculafecha.component.html',
  styleUrl: './tablapeliculafecha.component.css'
})
export class TablapeliculafechaComponent implements OnInit{

  cargando: boolean = true;
  error: string = '';
  mensajeExito: string ='';
  terminoBusqueda: string = '';
  mensajeBusqueda: string = '';
  fechaSeleccionada: string ="";
  peliculaFecha: PeliculaFecha[] = [];
  mensajeError : string = "";
  
  constructor(private route: ActivatedRoute,private peliculaService: PeliculasService) {}

  ngOnInit():void{
    this.obtenerFecha();
  }


  obtenerFecha():void{
    this.route.queryParams.subscribe(params => {
    this.fechaSeleccionada = params['fechaPub'];
     if (this.fechaSeleccionada) {
        this.buscarPorFecha();
      }
  });
  }


  buscarPorFecha(): void{
    this.mensajeBusqueda = '';
    this.mensajeError = '';
    this.cargando = true;
    this.error ='';

    this.peliculaService.buscarPeliculaPorFecha(this.fechaSeleccionada).subscribe({
      next:(datos) =>{
        this.peliculaFecha = datos;
        this.cargando=false;
        if(datos.length ===0){
            this.mensajeError = 'No existen películas para la fecha seleccionada.';
        }
      },
      error:(err) =>{
        console.error('Error al buscar películas por fecha:', err);
        this.peliculaFecha = [];
        this.mensajeError = 'Ocurrió un error al consultar las películas.';
        this.cargando = false;
      }
    })
  }

}
