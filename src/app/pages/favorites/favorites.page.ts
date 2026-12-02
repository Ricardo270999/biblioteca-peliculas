import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
})
export class FavoritesPage {
  favorites$;

  constructor(private favorites: FavoritesService) {
    this.favorites$ = this.favorites.list$;
  }
}
