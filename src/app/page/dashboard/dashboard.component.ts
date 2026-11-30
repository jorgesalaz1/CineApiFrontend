import { Component,OnInit } from '@angular/core';
import {PeliculasService} from '../../services/peliculas.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent  implements OnInit{

  totalPeliculas: number = 0;

  constructor(private peliculasService: PeliculasService  ){}

  ngOnInit(): void{
    this.contarPeliculas()
  }

  contarPeliculas(): void{
    this.peliculasService.obtenerPeliculas().subscribe({
      next:(datos) =>{
        this.totalPeliculas = datos.length;
      },
      error:(err) =>{
        console.log("Error al obtner Peliclas", err)
      }
    })
  }

}
