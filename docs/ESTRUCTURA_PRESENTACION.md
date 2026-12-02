# Estructura sugerida para la presentación (PowerPoint o Canva)

La exposición debe cubrir funcionalidades, decisiones de diseño, arquitectura y retos. Sugerencia de 10 diapositivas:

1. **Portada:** nombre de la app, tu nombre, curso y fecha.
2. **Objetivo:** qué problema resuelve (biblioteca de películas) y qué pide el proyecto.
3. **Funcionalidades:** inicio, búsqueda, detalle, favoritos, PWA. Incluye una captura de cada una.
4. **Tecnologías:** Angular, Ionic, Ionic Storage, TMDB API, Service Worker.
5. **Arquitectura:** diagrama simple `Páginas → Servicios → TMDB API / Storage`. Menciona módulos, lazy loading y componentes compartidos.
6. **Consumo de la API:** ejemplo de un endpoint y cómo lo usa `MoviesService` con `HttpClient`.
7. **Almacenamiento local:** cómo `FavoritesService` guarda y recupera favoritos con Ionic Storage.
8. **Diseño adaptable y horizontal:** capturas en vertical y horizontal; menciona las media queries y el scroll horizontal.
9. **Retos y soluciones:** por ejemplo, mantener sincronizado el corazón de favoritos, hacer que el diseño cambie en horizontal, publicar como PWA. Cuenta los retos reales que tú tuviste.
10. **Conclusiones y demo:** qué aprendiste, mejoras futuras (paginación infinita, filtros por género) y el enlace de la app y del repositorio.

Consejo: usa pocas palabras por diapositiva y capturas grandes; el detalle lo explicas tú hablando.
