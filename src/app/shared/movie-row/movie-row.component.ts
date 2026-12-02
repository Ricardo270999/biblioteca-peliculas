import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';

/** Fila con desplazamiento horizontal (carrusel) de tarjetas de películas. */
@Component({
  selector: 'app-movie-row',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './movie-row.component.html',
  styleUrls: ['./movie-row.component.scss'],
})
export class MovieRowComponent {
  @Input() title = '';
  @Input() movies: Movie[] = [];
  @Input() loading = false;

  readonly placeholders = Array.from({ length: 6 });

  trackById(_: number, movie: Movie) {
    return movie.id;
  }
}
