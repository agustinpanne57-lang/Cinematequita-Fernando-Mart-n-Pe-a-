# Cinematequita Fernando Martín Peña

Aplicación de escritorio para Windows que organiza una colección personal de películas locales. Integra datos importados de Letterboxd, fichas y pósteres de TMDB, reproducción mediante VLC y actualizaciones automáticas desde GitHub Releases. La interfaz está disponible en español e inglés.

El nombre es un homenaje personal. El proyecto no está afiliado ni cuenta con el respaldo de Fernando Martín Peña, Letterboxd, TMDB o VideoLAN.

## Funciones

- Interfaz bilingüe: español e inglés, con preferencia guardada localmente.
- Escaneo de carpetas y subcarpetas con archivos de vídeo.
- Biblioteca visual con pósteres, fichas, búsqueda, filtros y selecciones personales.
- Búsqueda automática de sinopsis, imágenes, géneros, dirección, duración y año en TMDB. Las consultas nuevas utilizan el idioma seleccionado.
- Importación de archivos CSV exportados desde Letterboxd.
- Reproducción de archivos locales mediante VLC.
- Almacenamiento local de biblioteca, token TMDB, idioma y preferencias.
- Comprobación automática de nuevas versiones y descarga/instalación desde GitHub Releases.

## Instalar en Windows

La versión distribuida se instala mediante `Cinematequita-Setup-0.5.0.exe`, publicado en la sección **Releases** del repositorio.

1. Descargá el instalador desde **Releases**.
2. Ejecutalo y completá la instalación.
3. Abrí Cinematequita desde el acceso directo del escritorio o el menú Inicio.
4. La aplicación comprueba si hay actualizaciones al iniciarse.

La primera instalación de esta versión es manual. A partir de entonces, las versiones futuras se actualizan desde la propia aplicación. La versión de desarrollo que se abre con `iniciar.bat` no utiliza el actualizador.

## Idiomas

Abrí **Ajustes → Idioma** y seleccioná **Español** o **English**. La preferencia se guarda en el archivo local de configuración y se mantiene al reiniciar la aplicación. Las búsquedas nuevas de TMDB usan el idioma elegido; los metadatos ya guardados no se reescriben automáticamente.

## TMDB y atribución

1. Creá una cuenta en TMDB y solicitá credenciales en [API Settings](https://www.themoviedb.org/settings/api).
2. Copiá el **API Read Access Token**.
3. Pegalo en Ajustes dentro de Cinematequita.

La aplicación muestra el logotipo oficial de TMDB y la atribución requerida en **Ajustes → Acerca de y créditos**. El logotipo enlaza con TMDB y se carga desde su dominio oficial. La interfaz muestra el aviso requerido en su redacción original: “This product uses the TMDB API but is not endorsed or certified by TMDB.”

Este producto utiliza la API de TMDB, pero no está respaldado ni certificado por TMDB. TMDB no respalda ni certifica esta aplicación. El uso de la API y las imágenes está sujeto a las condiciones y requisitos de atribución de TMDB. Consultá también las [pautas oficiales de logotipo y atribución](https://www.themoviedb.org/about/logos-attribution).

## Letterboxd

La aplicación importa los CSV de una exportación de datos de Letterboxd. Puede recuperar películas vistas, diario, puntuaciones, watchlist y reseñas cuando esos archivos están incluidos en la exportación. No inicia sesión en Letterboxd ni sincroniza directamente con una cuenta.

## VLC

Cinematequita abre los archivos locales en VLC Media Player. La aplicación intenta localizar VLC automáticamente; también permite seleccionar `vlc.exe` desde Ajustes.

## Datos y privacidad

La biblioteca, el token TMDB, el idioma y las preferencias se guardan localmente en el directorio de datos de la aplicación de Windows. La aplicación conserva el directorio `cineteca-personal` para no perder la biblioteca creada con versiones anteriores. Las películas permanecen en sus carpetas originales. No subas `settings.json`, respaldos personales ni tokens a GitHub.

## Desarrollo

Requisitos: Node.js 22 o superior.

```bash
npm install
npm start
```

La versión abierta con `npm start` es la versión de desarrollo y no utiliza el actualizador.

## Publicar una nueva versión (sin usar comandos)

El repositorio incluye `publicar-version.bat`, un asistente para preparar y publicar una versión.

### Configuración inicial (una sola vez)

1. Instalá [Git for Windows](https://git-scm.com/download/win).
2. Cloná este repositorio en tu computadora. Podés hacerlo con [GitHub Desktop](https://desktop.github.com/): iniciá sesión, elegí **File → Clone repository**, seleccioná este repositorio y elegí una carpeta local.
3. Si recibís una nueva versión del proyecto como ZIP, extraé su contenido dentro de esa carpeta clonada y aceptá reemplazar los archivos existentes. No borres la carpeta oculta `.git`.
4. Ejecutá `publicar-version.bat` con doble clic. Si Git solicita autorización, completá el inicio de sesión de GitHub.

### En cada actualización

1. Copiá los nuevos archivos del proyecto dentro de la carpeta local clonada, reemplazando los anteriores. Conservá la carpeta `.git`.
2. Hacé doble clic en `publicar-version.bat`.
3. Elegí el tipo de versión. Presioná Enter para una actualización pequeña (por ejemplo, `0.5.0` → `0.5.1`).
4. Revisá la lista de archivos y confirmá con `S`.

El asistente actualiza la versión en `package.json`, crea el commit, sube los cambios y publica la etiqueta `vX.Y.Z`. El workflow `.github/workflows/release-windows.yml` se activa con esa etiqueta, compila el instalador NSIS y lo publica en GitHub Releases. No hace falta crear la Release manualmente.

La aplicación instalada detectará la nueva versión y ofrecerá instalarla. La primera instalación sigue siendo manual.

**Importante:** no subas tokens, archivos `.env`, `settings.json`, `library.json` ni respaldos personales. El asistente bloquea algunos nombres de archivos privados conocidos, pero revisá siempre la lista antes de confirmar.

Si el repositorio se subió inicialmente desde el navegador de GitHub, eso no crea una copia Git local: primero hay que clonarlo siguiendo los pasos anteriores. No elimines la carpeta `.git` de esa copia.

Para compilar un instalador de prueba localmente, sin publicarlo:

```bash
npm install
npm run build:win
```

El instalador se genera en `dist/`.

## Tecnología

- Electron
- electron-updater
- electron-builder (instalador NSIS y publicación en GitHub Releases)
- HTML, CSS, JavaScript y Node.js
- TMDB API
- Letterboxd CSV export
- VLC Media Player
