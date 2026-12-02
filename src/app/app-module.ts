import { provideHttpClient } from '@angular/common/http';
import {
  NgModule,
  isDevMode,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ServiceWorkerModule } from '@angular/service-worker';
import { IonicModule } from '@ionic/angular/lazy';
import { IonicStorageModule } from '@ionic/storage-angular';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    // Almacenamiento local (IndexedDB / localStorage) para los favoritos
    IonicStorageModule.forRoot({ name: '__peliculasdb' }),
    AppRoutingModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      // Registra el Service Worker cuando la app esté estable (o a los 30 s)
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
  providers: [
    provideZoneChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
  ],
  bootstrap: [App],
})
export class AppModule {}
