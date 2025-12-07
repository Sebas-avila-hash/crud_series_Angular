import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Serie } from '../models/serie.model';

@Injectable({
  providedIn: 'root',
})
export class SeriesService {
  private apiUrl = environment.apiBaseUrl + '/series';

  constructor(private http: HttpClient){}

  // GET — Listar
  getSeries() {
    return this.http.get<Serie[]>(this.apiUrl);
  }

  // POST — Crear
  crearSerie(serie: Serie) {
    return this.http.post<Serie>(this.apiUrl, serie);
  }

  // PUT — Actualizar
  actualizarSerie(id: string, serie: Serie) {
    const { _id, ...bodySinId } = serie; // obligatorio según la guía
    return this.http.put(`${this.apiUrl}/${id}`, bodySinId);
  }

  // DELETE — Eliminar
  eliminarSerie(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
