import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Film } from './film.model';

@Injectable({ providedIn: 'root' })
export class FilmApiService {
  private baseUrl = 'http://localhost:8080/api/films';
  private savesUrl = 'http://localhost:8080/api/saves';

  constructor(private http: HttpClient) {}

  list(q: string, sort: string, dir: string) {
    let params = new HttpParams();
    if (q) params = params.set('q', q);
    if (sort) params = params.set('sort', sort);
    if (dir) params = params.set('dir', dir);
    return this.http.get<Film[]>(this.baseUrl, { params });
  }

  get(id: string) {
    return this.http.get<Film>(`${this.baseUrl}/${id}`);
  }

  add(film: Film) {
    return this.http.post<Film>(this.baseUrl, film);
  }

  update(id: string, film: Film) {
    return this.http.put<Film>(`${this.baseUrl}/${id}`, film);
  }

  delete(id: string) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // SALVATAGGI MULTIPLI
  listSaves() {
    return this.http.get<string[]>(this.savesUrl);
  }

  saveAs(name: string) {
    return this.http.post<any>(`${this.savesUrl}/${encodeURIComponent(name)}`, {});
  }

  loadFrom(name: string) {
    return this.http.post<any>(`${this.savesUrl}/${encodeURIComponent(name)}/load`, {});
  }

  deleteSave(name: string) {
    return this.http.delete<any>(`${this.savesUrl}/${encodeURIComponent(name)}`);
  }
}
