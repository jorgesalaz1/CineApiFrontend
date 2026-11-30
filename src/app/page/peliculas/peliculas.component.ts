import {RouterLink, RouterLinkActive} from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component, OnInit} from '@angular/core';
import { PeliculasService } from '../../services/peliculas.service'; 
import { Pelicula } from '../../model/pelicula.model';
import { FormsModule } from '@angular/forms';
import { PeliculaFecha } from '../../model/peliculafecha.model';

@Component({
  selector: 'app-peliculas',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './peliculas.component.html',
  styleUrl: './peliculas.component.css'
})
export class PeliculasComponent implements OnInit {

  peliculas: Pelicula[] = [];
  cargando: boolean = true;
  error: string = '';
  mensajeExito: string ='';
  mensajeError:string="";
  terminoBusqueda: string = '';
  fechaSeleccionada: string ="";
  mensajeBusqueda: string ="";
  
  
  constructor( private peliculaService: PeliculasService ){ }

  ngOnInit(): void{
    this.listarPelicula();
  }

  obtenerPoster(nombrePelicula:string) : string{
    const poster :{[key:string]: string} ={
          'Titanic': '/posters/Titanic.jpg',
          'Interestelar': '/posters/Interestelar.jpg',
          'Pescador': '/posters/Pescador.jpg',
          'Spiderman': '/posters/Spiderman.jpg',
          'Pozos de Sangre': '/posters/Pozos.jpg',
          'Matilda': '/posters/Matilda.jpg',
          'El Irlandes': '/posters/El irlandes.jpg',
          'Blancanieves': '/posters/Blancanieves.jpg',
          'Frozen 1':'/posters/Frozen.jpg',
          'Frozen 2':'/posters/Frozen2.jpg',
          'Zootipia 1': 'posters/Zoo.jpg',
          'Luna de Avellaneda': '/posters/Luna.jpg',
          'El diablo viste a la moda':'/posters/Moda.jpg',
          'Bugonia':'/posters/Bugonia.jpg'
    }
    return poster[nombrePelicula] || '/posters/sin-poster.jpg';

  }

  listarPelicula(): void{
    this.cargando = true;
    this.error = '';

    this.peliculaService.obtenerPeliculas().subscribe(
      {
        next:(datos) =>{
          this.peliculas = datos;
          this.cargando = false;
        },
        error:(err) =>{
        console.error('Error al cargar la perlicula', err);
        this.error = 'No se pudieron cargar las pelicula';
        this.cargando= false;
        }
      }
    )
  }

  eliminarPelicula(id:number): void{
    const confirmar = confirm('¿Estás seguro de que deseas desactivar esta película?');
    if(!confirmar){
      return;
    }
    this.peliculaService.eliminarPeliculaPorId(id).subscribe({
      next:() =>{
        this.peliculas = this.peliculas.filter(pelicula => pelicula.idPelicula !==id);
        this.mensajeExito = 'La pelicula se ha desctivado con exito'
      },
      error:(err)=>{
        console.error('Error al desactivar la película:', err);
        this.error = 'No se pudo desactivar la película.';
      }
    })
  }

  buscarPorNombre():void{
    const nombre = this.terminoBusqueda.trim();
    if(!nombre){
      this.mensajeBusqueda = '';
      this.listarPelicula();
      return;
    }
    this.cargando = true;
    this.error ='';
    this.mensajeBusqueda='';
    this.peliculaService.buscarPeliculaPorNombre(nombre).subscribe({
      next:(datos)=>{
        this.peliculas= datos;
        this.cargando=false;
      },
      error:(err)=>{
        console.error('Error al buscar el nombre de la pelicula:', err);
        this.mensajeBusqueda='No se encontro una pelicula con ese nombre';
        this.peliculas=[];
        this.cargando=false;
      }
    })
  }

  }
