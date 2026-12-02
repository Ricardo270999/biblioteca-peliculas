# Guion para el video demostrativo (5–10 min)

Graba desde el emulador, el celular o el navegador con vista móvil. Habla con tus palabras: esto es una guía de orden, no un texto para leer. Si tu profesor dio una rúbrica, revisa que cada punto aparezca.

| Tiempo | Qué mostrar | Qué explicar |
| --- | --- | --- |
| 0:00 – 0:30 | Pantalla de inicio de la app | Tu nombre, el curso y qué hace la app. |
| 0:30 – 2:00 | **Inicio**: filas horizontales, deslizar, pull-to-refresh | Se consumen 4 endpoints de TMDB (cartelera, populares, mejor valoradas, próximamente). Las filas son un componente reutilizable (`app-movie-row`) con scroll horizontal en CSS. |
| 2:00 – 3:30 | **Detalle**: tocar una película, ver sinopsis, reparto, tráiler | Ruta `/movie/:id`. Se lee el `id` con `ActivatedRoute`, y una sola llamada trae detalle, reparto y videos (`append_to_response`). |
| 3:30 – 4:30 | **Favoritos**: tocar el corazón, ir a la pestaña Favoritos, cerrar y reabrir la app | `FavoritesService` guarda la lista con **Ionic Storage**; un `BehaviorSubject` mantiene la interfaz sincronizada. Los datos persisten. |
| 4:30 – 5:30 | **Buscar**: escribir un título | `ion-searchbar` con `debounce` de 500 ms para no saturar la API. |
| 5:30 – 6:30 | **Enrutamiento**: pestañas inferiores, botón atrás | Tabs con rutas hijas y *lazy loading* (cada página es un módulo que se carga cuando se necesita). |
| 6:30 – 7:30 | **Diseño horizontal**: girar el dispositivo o redimensionar la ventana | Media queries `orientation: landscape` y `min-width`: tarjetas compactas, detalle con póster a un lado, cuadrículas con más columnas. |
| 7:30 – 8:30 | **Código**: abrir en VS Code `movies.service.ts`, `favorites.service.ts` y una página | Muestra cómo se organiza: modelos, servicios, páginas, módulos compartidos. |
| 8:30 – 9:30 | **PWA**: abrir la URL publicada y mostrar "Instalar app" | Manifest, Service Worker y que está publicada con HTTPS. |
| 9:30 – 10:00 | Cierre | Retos que enfrentaste y qué mejorarías. |

## Consejos de grabación

- Cierra notificaciones y usa una API key válida para que se vean los pósters.
- Haz una prueba de 30 segundos para confirmar que se escucha tu voz.
- Mantén el video entre 5 y 10 minutos.
