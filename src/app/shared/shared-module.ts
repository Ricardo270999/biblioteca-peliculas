import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { MovieCardComponent } from './movie-card/movie-card.component';
import { MovieRowComponent } from './movie-row/movie-row.component';

@NgModule({
  declarations: [MovieCardComponent, MovieRowComponent],
  imports: [CommonModule, IonicModule],
  exports: [MovieCardComponent, MovieRowComponent],
})
export class SharedModule {}
