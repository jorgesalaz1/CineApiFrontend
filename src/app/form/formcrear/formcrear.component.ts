import { Component } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Pelicula } from '../../model/pelicula.model';
import { PeliculasService } from '../../services/peliculas.service'; 
import { Router } from '@angular/router';



@Component({
  selector: 'app-formcrear',
  imports: [CommonModule, FormsModule],
  templateUrl: './formcrear.component.html',
  styleUrl: './formcrear.component.css'
})
export class FormcrearComponent {
  
  
  pelicula: Pelicula = {
    idPelicula: 0,
    nombre: '',
    duracion: 0,
    estado: true
};

mensajeExito: string = '';
mensajeError: string ='';
guardando: boolean = false;

constructor( private peliculaService : PeliculasService,  private router: Router){}

guardarPelicula(form:any):void{
  if(form.invalid){
    form.control.markAllAsTouched();
    return
  }

 this.guardando = true;

  const nuevaPelicula ={
    nombre: this.pelicula.nombre,
    duracion: this.pelicula.duracion,
    estado: this.pelicula.estado,
  };

  this.peliculaService.crearPelicula(nuevaPelicula).subscribe({
    next:(respuesta) =>{
      this.mensajeError="";
        console.log('Datos de la película:', nuevaPelicula);
        this.mensajeExito = "Se ha registrado correctamente la pelicula";
        form.resetForm({estado:true});
        this.guardando=false;
    },
    error:(err) =>{
      this.mensajeExito="";
      console.error('Error al registrar película:', err);
      this.mensajeError="No se pudo guardar la pelicula";
      this.guardando=false;
    }
  })
}

}
