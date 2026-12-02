import { ChangeDetectionStrategy, Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { film, heart, search } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  standalone: false,
  // Angular 22 usa OnPush por defecto; aquí se usa la detección de cambios clásica (como en el curso)
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './tabs.page.html',
})
export class TabsPage {
  constructor() {
    addIcons({ film, search, heart });
  }
}
