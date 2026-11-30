import { Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { PeliculasService } from '../../services/peliculas.service'; 
import { Router, ActivatedRoute } from '@angular/router';
import { Pelicula } from '../../model/pelicula.model';


@Component({
  selector: 'app-formeditar',
  imports: [CommonModule, FormsModule],
  templateUrl: './formeditar.component.html',
  styleUrl: './formeditar.component.css'
})
export class FormeditarComponent implements OnInit{

  pelicula: Pelicula = {
    idPelicula: 0,
    nombre: '',
    duracion: 0,
    estado: true
  };

  mensajeExito = '';
  mensajeError = '';
  guardando = false;
  cargando = true;

  ngOnInit(){
    this.obtenerPeliculaPorId();
  }


constructor( private peliculaService : PeliculasService,  private router: Router, private route: ActivatedRoute){}

obtenerPeliculaPorId() : void{
  const id = Number(this.route.snapshot.paramMap.get('id'));
  if (!id || isNaN(id)) {
      console.log('Este es el id:' , id);
      this.mensajeError = 'ID de película no válido';
      this.cargando = false;
      return;
    }

    this.peliculaService.obtenerPeliculaPorId(id).subscribe({
      next: (respuesta) => {
        this.pelicula = respuesta;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar película:', err);
        this.mensajeError = 'No se pudo cargar la película';
        this.cargando = false;
      }
    });
}



actualizarPelicula(form:any):void{
  if(form.invalid){
    form.control.markAllAsTouched();
    return
  }

 this.guardando = true;
 const id = this.pelicula.idPelicula;

  const nuevaPelicula ={
    nombre: this.pelicula.nombre,
    duracion: this.pelicula.duracion,
    estado: this.pelicula.estado,
  };

  this.peliculaService.modificarPeliculas(id,nuevaPelicula).subscribe({
    next:(respuesta) =>{
      this.mensajeError="";
        this.mensajeExito = "Se ha actualizado correctamente la pelicula";
        this.guardando=false;
    },
    error:(err) =>{
      this.mensajeExito="";
      console.error('Error al actualizarr película:', err);
      this.mensajeError="No se pudo actualizar la pelicula";
      this.guardando=false;
    }
  })
}
}
