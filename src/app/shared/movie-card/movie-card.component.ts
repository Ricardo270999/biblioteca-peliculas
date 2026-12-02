import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movie-card',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss'],
})
export class MovieCardComponent {
  @Input() movie!: Movie;

  constructor(private movies: MoviesService, private router: Router) {}

  get poster(): string {
    return this.movies.image(this.movie.poster_path, 'w342');
  }

  get year(): string {
    return this.movie.release_date ? this.movie.release_date.slice(0, 4) : '';
  }

  open() {
    this.router.navigate(['/movie', this.movie.id]);
  }
}
