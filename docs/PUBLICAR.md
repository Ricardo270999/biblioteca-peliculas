# Cómo publicar la app (PWA + GitHub)

## 1. Subir el código a un repositorio público de GitHub

1. Crea un repositorio **público** vacío en <https://github.com/new> (sin README, sin .gitignore).
2. En la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Proyecto final: biblioteca de películas"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

> ⚠️ La API key de TMDB va dentro de `src/environments/environment.ts`. En una app del navegador la key siempre es visible para quien la use, y la de TMDB es gratuita, así que para este proyecto es aceptable. Si prefieres no exponerla en el repositorio, deja `TU_API_KEY_AQUI` en GitHub y coloca la real solo en tu copia local antes de compilar.

## 2. Publicar la PWA (elige una opción)

### Opción A: Netlify (la más rápida)

1. Compila: `npm run build:gh`
2. Entra a <https://app.netlify.com/drop> y **arrastra la carpeta `dist/peliculas/browser`**.
3. Netlify te da una URL `https://algo.netlify.app`. Esa es la que entregas.

### Opción B: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # carpeta pública: dist/peliculas/browser · SPA: Sí
npm run build:gh
firebase deploy
```

### Opción C: GitHub Pages

1. Compila indicando el nombre del repositorio:

   ```bash
   npx ng build --base-href /TU_REPOSITORIO/
   ```

2. Sube el contenido de `dist/peliculas/browser` a una rama `gh-pages`:

   ```bash
   npx angular-cli-ghpages --dir=dist/peliculas/browser
   ```

3. En GitHub: *Settings → Pages → Branch: gh-pages*. La URL será `https://TU_USUARIO.github.io/TU_REPOSITORIO/`.

La app usa rutas con `#` (hash), por eso funciona en GitHub Pages sin configuración extra.

## 3. Comprobar que es una PWA

1. Abre la URL publicada en Chrome.
2. F12 → pestaña **Application** → **Manifest** y **Service Workers**: deben aparecer sin errores.
3. En el celular: menú del navegador → **Instalar aplicación / Agregar a pantalla de inicio**.
4. Lighthouse (F12 → Lighthouse → *Progressive Web App*) también te lo confirma.

> El Service Worker solo funciona con **HTTPS** (o `localhost`). Netlify, Firebase y GitHub Pages ya lo dan.

Pon el enlace publicado en la sección de entrega y en el README del repositorio.
