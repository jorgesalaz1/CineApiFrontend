import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment.develop';
import { Funcion } from '../model/funcion.model';
import { RespuestaApi } from '../model/respuesta-api.model';

@Injectable({
  providedIn: 'root'
})
export class FuncionService {
  private apiUrl = `${environment.apiUrl}/Funcion`

  constructor(private http: HttpClient) { }

  obtenerFunciones(): Observable<Funcion[]>{
    return this.http.get<Funcion[]>(this.apiUrl);
  }

  obtenerFuncionesPorFecha(fecha:string): Observable<Funcion[]>{
    return this.http.get<Funcion[]>(`${this.apiUrl}/PorFecha`,{params:{fecha:fecha}});
  }

  obtenerFuncionesPorSalaFecha(idSala:number, fecha:string): Observable<Funcion[]>{
    return this.http.get<Funcion[]>(`${this.apiUrl}/PorSala/${idSala}`,{params:{fecha:fecha}}); 
  }

  crearFuncion(funcion: Omit<Funcion, 'idFuncion' | 'estado' | 'peliculaSalaCine'>) : Observable<RespuestaApi>{
    return this.http.post<RespuestaApi>(this.apiUrl, funcion);
  }

  cancelarFuncion(id:number): Observable<RespuestaApi>{
    return this.http.delete<RespuestaApi>(`${this.apiUrl}/${id}`);
  } 

}
