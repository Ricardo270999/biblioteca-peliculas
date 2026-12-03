# 🎬 Biblioteca de Películas

Aplicación móvil y web (PWA) para explorar películas, buscarlas y guardar tus favoritas. Desarrollada como **Proyecto Final – App 1** del curso *Ionic 6: Crear aplicaciones iOS, Android con Angular* (Sección 10).

## Descripción general

La app consume la API pública de [TMDB](https://www.themoviedb.org/) y permite:

- **Inicio:** ver películas en cartelera, populares, mejor valoradas y próximos estrenos en filas con **desplazamiento horizontal**.
- **Buscar:** encontrar películas por nombre con búsqueda en tiempo real.
- **Detalle:** ver póster, sinopsis, géneros, duración, calificación, reparto (carrusel horizontal) y enlace al tráiler.
- **Favoritos:** guardar y quitar películas favoritas. Se almacenan en el dispositivo con **Ionic Storage**, por lo que siguen ahí al cerrar la app.
- **Diseño adaptable con enfoque horizontal:** el layout cambia en modo horizontal y en pantallas anchas (tarjetas compactas, detalle con póster a la izquierda, cuadrículas con más columnas).
- **PWA:** se puede instalar en el celular o computadora y funciona con Service Worker.

## Tecnologías y dependencias

| Tecnología | Uso |
| --- | --- |
| [Angular](https://angular.dev/) 22 (NgModules) | Framework principal, rutas con carga perezosa |
| [Ionic Framework](https://ionicframework.com/) (`@ionic/angular`) | Componentes de interfaz móvil |
| [Ionic Storage](https://github.com/ionic-team/ionic-storage) (`@ionic/storage-angular`) | Almacenamiento local de favoritos |
| [Ionicons](https://ionic.io/ionicons) | Iconos |
| [@angular/service-worker](https://angular.dev/ecosystem/service-workers) | Soporte PWA (instalable y caché) |
| [TMDB API](https://developer.themoviedb.org/docs) | Datos de películas |
| RxJS, zone.js, TypeScript, SCSS | Programación reactiva y estilos |

### Estructura del proyecto

```
src/app/
├── models/          # Interfaces (Movie, MovieDetail...)
├── services/
│   ├── movies.service.ts      # Consumo de la API de TMDB (HttpClient)
│   └── favorites.service.ts   # Favoritos con Ionic Storage
├── shared/          # Tarjeta de película y fila horizontal reutilizables
└── pages/
    ├── tabs/        # Navegación inferior
    ├── home/        # Inicio
    ├── search/      # Búsqueda
    ├── favorites/   # Favoritos
    └── detail/      # Detalle de película (ruta /movie/:id)
src/environments/environment.ts   # API key de TMDB
```

## Instrucciones para instalación y ejecución local

**Requisitos:** [Node.js](https://nodejs.org/) **22.22 o superior** (o 24 LTS; incluye npm) y [Git](https://git-scm.com/). Revisa tu versión con `node -v`; Angular 22 no funciona con versiones anteriores.

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   cd TU_REPOSITORIO
   npm install
   ```

2. Consigue tu API key gratuita de TMDB (cuenta en themoviedb.org → *Configuración* → *API*) y pégala en `src/environments/environment.ts`:

   ```ts
   export const environment = {
     tmdbApiKey: 'TU_API_KEY_AQUI',
     // ...
   };
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm start
   ```

   Abre <http://localhost:4200>. Para verla como celular, usa las herramientas de desarrollador del navegador (F12 → icono de dispositivo móvil).

### Compilar para producción (PWA)

```bash
npm run build:gh
```

El resultado queda en `dist/peliculas/browser`. El Service Worker solo se activa en la versión de producción, no en `npm start`. Para probarla en local:

```bash
npx http-server dist/peliculas/browser -p 8080
```

La guía para publicarla en internet está en [`docs/PUBLICAR.md`](docs/PUBLICAR.md).

## Capturas de pantalla

> Agrega aquí tus capturas guardándolas en `docs/capturas/` y enlazándolas así:

| Inicio | Detalle | Favoritos |
| --- | --- | --- |
| `![Inicio](docs/capturas/inicio.png)` | `![Detalle](docs/capturas/detalle.png)` | `![Favoritos](docs/capturas/favoritos.png)` |

## Créditos

- Datos e imágenes de películas: [The Movie Database (TMDB)](https://www.themoviedb.org/). *Este producto usa la API de TMDB pero no está avalado ni certificado por TMDB.*
- Componentes de interfaz: [Ionic Framework](https://ionicframework.com/) e iconos de [Ionicons](https://ionic.io/ionicons).
- Proyecto académico del curso *Legacy – Ionic 6: Crear aplicaciones iOS, Android con Angular*.
- Autor: Ricardo Arturo Marrufo Polanco
