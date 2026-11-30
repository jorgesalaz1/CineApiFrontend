import { Injectable } from '@angular/core';
import { Pelicula } from '../model/pelicula.model';           
import { Router } from '@angular/router';    
import { environment } from '../environment/environment.develop';       
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PeliculaFecha } from '../model/peliculafecha.model';



@Injectable({
  providedIn: 'root'
})
export class PeliculasService {
  
  private apiUrl = `${environment.apiUrl}/Peliculas`

  constructor(private http: HttpClient, private router:Router) { }

  obtenerPeliculas(): Observable<Pelicula[]>{
    return this.http.get<Pelicula[]>(this.apiUrl);
  }

  crearPelicula(pelicula: Omit<Pelicula, 'idPelicula'>) : Observable<Pelicula>{
    return this.http.post<Pelicula>(this.apiUrl, pelicula);
  }

  modificarPeliculas(id:number, pelicula:Omit<Pelicula,'idPelicula'>): Observable<Pelicula>{
    return this.http.put<Pelicula>(`${this.apiUrl}/${id}`, pelicula);
  }

  obtenerPeliculaPorId(id:number): Observable<Pelicula>{
    return this.http.get<Pelicula>(`${this.apiUrl}/${id}`)
  }

  eliminarPeliculaPorId(id:number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  buscarPeliculaPorNombre(nombre:string): Observable<Pelicula[]>{
    return this.http.get<Pelicula[]>(`${this.apiUrl}/nombrePeliculas`,{params:{nombre:nombre}});
  }

  buscarPeliculaPorFecha(fecha:string): Observable<PeliculaFecha[]>{
      return this.http.get<PeliculaFecha[]>(`${this.apiUrl}/FechaPublicacion`,{params:{fechaPub:fecha}});
  }

  buscarSalaPorNombre(nombreSala:string): Observable<string>{
    return this.http.get(`${this.apiUrl}/nombreSala`,
                          {
                           params:{salaNombre: nombreSala},
                           responseType:'text'
                          });
  }
}
