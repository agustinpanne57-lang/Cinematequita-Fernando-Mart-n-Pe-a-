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

## Publicar una nueva versión (mantenedores)

El repositorio incluye `.github/workflows/release-windows.yml`.

1. Actualizá `version` en `package.json` (por ejemplo, de `0.5.0` a `0.5.1`).
2. Subí los cambios a la rama principal.
3. Creá y publicá un tag nuevo con el mismo número, precedido por `v` (por ejemplo, `v0.5.1`).
4. GitHub Actions compila el instalador de Windows y lo adjunta a la Release junto con los archivos que necesita el actualizador.
5. Cuando una persona abra Cinematequita, la aplicación detectará esa versión, la descargará y ofrecerá reiniciarse para instalarla.

El workflow utiliza `GITHUB_TOKEN` de GitHub Actions. En los ajustes del repositorio, **Settings → Actions → General → Workflow permissions**, habilitá permisos de lectura y escritura si el repositorio los restringe.

Para compilar localmente un instalador de prueba sin publicarlo:

```bash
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
