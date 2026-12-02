import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Movie } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-search',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage {
  query = '';
  movies: Movie[] = [];
  loading = false;
  searched = false;

  constructor(private moviesService: MoviesService) {}

  onSearch(event: any) {
    this.query = (event.detail.value ?? '').trim();

    if (this.query.length < 2) {
      this.movies = [];
      this.searched = false;
      return;
    }

    this.loading = true;
    this.moviesService.search(this.query).subscribe({
      next: (res) => {
        this.movies = res.results;
        this.searched = true;
        this.loading = false;
      },
      error: () => {
        this.movies = [];
        this.searched = true;
        this.loading = false;
      },
    });
  }
}
