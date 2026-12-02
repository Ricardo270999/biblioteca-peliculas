import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, heartOutline, playCircle, star } from 'ionicons/icons';
import { Observable, map } from 'rxjs';
import { MovieDetail } from '../../models/movie';
import { FavoritesService } from '../../services/favorites.service';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-detail',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
})
export class DetailPage implements OnInit {
  movie?: MovieDetail;
  loading = true;
  error = false;

  // Se recalcula cada vez que cambia la lista de favoritos guardada en Storage.
  isFavorite$: Observable<boolean>;

  constructor(
    private route: ActivatedRoute,
    private moviesService: MoviesService,
    private favorites: FavoritesService,
    private toast: ToastController,
  ) {
    addIcons({ heart, heartOutline, playCircle, star });
    this.isFavorite$ = this.favorites.list$.pipe(
      map((list) => list.some((m) => m.id === this.movie?.id)),
    );
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.moviesService.getDetail(id).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  get backdrop(): string {
    return this.moviesService.image(this.movie?.backdrop_path ?? this.movie?.poster_path ?? null, 'w780');
  }

  get poster(): string {
    return this.moviesService.image(this.movie?.poster_path ?? null, 'w342');
  }

  get cast() {
    return (this.movie?.credits?.cast ?? []).slice(0, 15);
  }

  get trailerUrl(): string | null {
    const videos = this.movie?.videos?.results ?? [];
    const trailer = videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer');
    return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;
  }

  profile(path: string | null) {
    return this.moviesService.image(path, 'w185');
  }

  async toggleFavorite() {
    if (!this.movie) return;
    const added = await this.favorites.toggle(this.movie);
    const t = await this.toast.create({
      message: added ? 'Agregada a favoritos' : 'Eliminada de favoritos',
      duration: 1400,
      position: 'bottom',
    });
    await t.present();
  }
}
