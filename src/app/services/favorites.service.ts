import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject } from 'rxjs';
import { Movie } from '../models/movie';

const KEY = 'favoritos';

/** Guarda las películas favoritas en el almacenamiento local (Ionic Storage). */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private _storage: Storage | null = null;
  private ready: Promise<void>;
  private favorites$ = new BehaviorSubject<Movie[]>([]);

  /** Observable con la lista actual de favoritos. */
  readonly list$ = this.favorites$.asObservable();

  constructor(private storage: Storage) {
    this.ready = this.init();
  }

  private async init() {
    this._storage = await this.storage.create();
    const saved = await this._storage.get(KEY);
    this.favorites$.next(saved ?? []);
  }

  isFavorite(id: number): boolean {
    return this.favorites$.value.some((m) => m.id === id);
  }

  async toggle(movie: Movie): Promise<boolean> {
    await this.ready;
    let list = this.favorites$.value;
    const exists = list.some((m) => m.id === movie.id);
    if (exists) {
      list = list.filter((m) => m.id !== movie.id);
    } else {
      // Se guarda solo lo necesario para mostrar la tarjeta.
      list = [
        {
          id: movie.id,
          title: movie.title,
          overview: movie.overview,
          poster_path: movie.poster_path,
          backdrop_path: movie.backdrop_path,
          release_date: movie.release_date,
          vote_average: movie.vote_average,
        },
        ...list,
      ];
    }
    await this._storage!.set(KEY, list);
    this.favorites$.next(list);
    return !exists;
  }
}
