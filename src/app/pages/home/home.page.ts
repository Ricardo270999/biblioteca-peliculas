import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';

interface Section {
  title: string;
  movies: Movie[];
  loading: boolean;
}

@Component({
  selector: 'app-home',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  error = false;

  sections: Section[] = [
    { title: 'En cartelera', movies: [], loading: true },
    { title: 'Populares', movies: [], loading: true },
    { title: 'Mejor valoradas', movies: [], loading: true },
    { title: 'Próximamente', movies: [], loading: true },
  ];

  constructor(private moviesService: MoviesService) {}

  ngOnInit() {
    this.load();
  }

  load(event?: any) {
    this.error = false;
    const calls = [
      this.moviesService.getNowPlaying(),
      this.moviesService.getPopular(),
      this.moviesService.getTopRated(),
      this.moviesService.getUpcoming(),
    ];
    let pending = calls.length;

    calls.forEach((call$, i) => {
      call$.subscribe({
        next: (res) => {
          this.sections[i].movies = res.results;
          this.sections[i].loading = false;
        },
        error: () => {
          this.sections[i].loading = false;
          this.error = true;
        },
        complete: () => {
          if (--pending === 0) event?.target.complete();
        },
      });
    });
  }
}
