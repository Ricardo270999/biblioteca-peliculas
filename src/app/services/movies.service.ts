import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { MovieDetail, MoviesResponse } from '../models/movie';

/** Servicio que consume la API externa de TMDB. */
@Injectable({ providedIn: 'root' })
export class MoviesService {
  constructor(private http: HttpClient) {}

  private get<T>(path: string, extra: Record<string, string | number> = {}): Observable<T> {
    let params = new HttpParams()
      .set('api_key', environment.tmdbApiKey)
      .set('language', environment.language);
    for (const key of Object.keys(extra)) {
      params = params.set(key, String(extra[key]));
    }
    return this.http.get<T>(`${environment.tmdbUrl}${path}`, { params });
  }

  getNowPlaying(page = 1) {
    return this.get<MoviesResponse>('/movie/now_playing', { page });
  }

  getPopular(page = 1) {
    return this.get<MoviesResponse>('/movie/popular', { page });
  }

  getTopRated(page = 1) {
    return this.get<MoviesResponse>('/movie/top_rated', { page });
  }

  getUpcoming(page = 1) {
    return this.get<MoviesResponse>('/movie/upcoming', { page });
  }

  search(query: string, page = 1) {
    return this.get<MoviesResponse>('/search/movie', { query, page });
  }

  getDetail(id: number) {
    return this.get<MovieDetail>(`/movie/${id}`, {
      append_to_response: 'credits,videos',
    });
  }

  /** Construye la URL de una imagen de TMDB. */
  image(path: string | null, size = 'w342'): string {
    return path ? `${environment.imageUrl}/${size}${path}` : 'no-poster.svg';
  }
}
