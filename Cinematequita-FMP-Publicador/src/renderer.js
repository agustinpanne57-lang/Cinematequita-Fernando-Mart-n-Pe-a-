const state = {
  library: { folders: [], movies: [] },
  filter: 'all',
  query: '',
  sort: 'added',
  listMode: false,
  selectedId: null,
  tmdbMovieId: null,
  language: 'es'
};


const I18N = {
  es: {
    untitled: 'Sin título', collection: 'COLECCIÓN', library: 'Biblioteca', watchlist: 'Pendientes', watched: 'Vistas', favorites: 'Favoritas', noLocalFile: 'Sin archivo local',
    sources: 'FUENTES', importLetterboxd: 'Importar Letterboxd', addFolder: 'Agregar carpeta', yourArchive: 'TU ARCHIVO', settings: 'Ajustes', exportBackup: 'Exportar respaldo',
    sidebarFootnote: 'Una biblioteca para mirar con tiempo.', myCollection: 'MI COLECCIÓN', searchPlaceholder: 'Buscar título, director, año…', rescanTitle: 'Volver a escanear las carpetas', refresh: 'Actualizar',
    homeEyebrow: 'TU CINEMATECA, EN CASA', heroTitle: 'El cine que <em>guardás.</em>', heroDescription: 'Una biblioteca privada para tus películas, tus visionados y tus próximos descubrimientos.',
    addMovies: 'Agregar películas', importLetterboxdData: 'Importar datos de Letterboxd', titles: 'TÍTULOS', toWatch: 'POR VER', statNoteDefault: 'Tu colección, sin algoritmos.',
    enrich: 'Completar fichas', enrichTitle: 'Buscar automáticamente pósteres y fichas faltantes en TMDB', sortMovies: 'Ordenar películas', sortAdded: 'Agregadas recientemente', sortTitle: 'Título A–Z',
    sortYearDesc: 'Año: más recientes', sortYearAsc: 'Año: más antiguas', sortRating: 'Tu puntuación', posterView: 'Vista de pósteres', listView: 'Vista de lista', queryingTmdb: 'Consultando TMDB…',
    emptyTitle: 'Todavía no hay películas en tu archivo.', emptyCopy: 'Agregá una carpeta de tu computadora para empezar. Vamos a buscar los archivos de vídeo automáticamente.', chooseFolder: 'Elegir carpeta',
    filesStayLocal: 'Los archivos permanecen en tu computadora.', movieDetails: 'Ficha de película', close: 'Cerrar', linkedTmdb: 'FICHA VINCULADA A TMDB', movieSheet: 'FICHA DE PELÍCULA',
    originalTitle: 'Título original: {title}', noOverview: 'Todavía no hay una sinopsis para esta película. Podés buscar su ficha en TMDB para incorporar la descripción, el póster y los datos técnicos.',
    director: 'DIRECCIÓN', release: 'ESTRENO', runtime: 'DURACIÓN', yourLetterboxdRating: 'Tu puntuación en Letterboxd', noImportedRating: 'Sin puntuación importada de Letterboxd',
    playVlc: '▶ Reproducir con VLC', noLocalAssociated: 'Sin archivo local asociado', markWatched: '✓ Marcar como vista', markUnwatched: '✓ Vista', favorite: '♡ Favorita', inFavorites: '♥ En favoritas',
    openLetterboxd: 'Abrir en Letterboxd ↗', notLinkedLetterboxd: 'No vinculada a Letterboxd', localFile: 'ARCHIVO LOCAL', noLocalMovieFile: 'Esta película no tiene un archivo local asociado.', showInFolder: 'Mostrar en carpeta',
    yourLetterboxdReview: 'TU RESEÑA EN LETTERBOXD', errorSaveChange: 'No se pudo guardar el cambio.', folderAdded: 'Carpeta agregada. {count} películas locales en tu archivo.', errorReadFolder: 'No se pudo leer la carpeta.',
    importCompleted: 'Importación completada: {count} registros procesados.', errorImportLetterboxd: 'No se pudo importar Letterboxd.', foundSheet: 'Ficha encontrada', noSafeMatch: 'Sin coincidencia segura', queryError: 'Error de consulta',
    progressCount: '{index} / {total} · {matched} completadas', searchProgress: 'Buscando {index}/{total}…', autoSheetsFailed: 'No se pudieron completar automáticamente las fichas.',
    autoCompleting: 'Completando automáticamente…', preparing: 'Preparando…', autoSearchMissing: 'Buscando automáticamente las películas que faltan…', preparingSearch: 'Preparando la búsqueda de películas…',
    processFinished: 'Proceso terminado', enrichmentSummary: '{matched} completadas · {unresolved} sin coincidencia segura · {errors} errores', enrichmentToast: 'TMDB: {matched} fichas completadas; {unresolved} sin coincidencia segura; {errors} errores.',
    completeSheets: 'Completar fichas', searchTmdb: 'Buscar ficha en TMDB', searching: 'Buscando…', matchesFor: 'Coincidencias: {title}', unknownYear: 'Año desconocido', noOverviewAvailable: 'Sin sinopsis disponible.',
    noMatch: 'No encontramos coincidencias. Probá editar el título o buscar otra película.', errorSearchTmdb: 'No se pudo consultar TMDB.', linkedTmdbToast: 'Ficha de TMDB vinculada a la película.',
    errorSaveTmdb: 'No se pudo guardar la ficha.', vlcAuto: 'VLC: búsqueda automática', preferences: 'PREFERENCIAS', language: 'IDIOMA', player: 'REPRODUCTOR',
    playerDescription: 'La aplicación abre los archivos de vídeo en VLC Media Player, instalado en tu computadora.', chooseVlc: 'Seleccionar vlc.exe', tmdbTokenDescription: 'Permite completar las películas con sinopsis, pósteres, géneros, dirección y duración. Guardá el token y después usá «Completar fichas» para procesar automáticamente la colección. El token se guarda localmente en tu computadora.',
    tokenPlaceholder: 'Pegá aquí tu API Read Access Token', tmdbTokenHelp: 'Podés obtenerlo gratis para uso no comercial en', tmdbSettings: 'tu configuración de TMDB', saveSettings: 'Guardar ajustes', updates: 'ACTUALIZACIONES',
    updatesOnStartup: 'Se buscan actualizaciones automáticamente al iniciar.', checkUpdates: 'Buscar actualizaciones', aboutCredits: 'ACERCA DE Y CRÉDITOS', tmdbDataSource: 'Datos cinematográficos e imágenes proporcionados por TMDB.',
    tmdbDisclaimer: 'This product uses the TMDB API but is not endorsed or certified by TMDB.', tmdbDrawerCredit: 'Los datos y las imágenes de las películas son proporcionados por TMDB. Este producto utiliza la API de TMDB, pero no está respaldado ni certificado por TMDB.', tmdbSite: 'The Movie Database', offlineNote: 'La conexión con TMDB es opcional. La biblioteca local y la importación de Letterboxd funcionan sin configurar una cuenta de TMDB.',
    linkMetadata: 'VINCULAR METADATOS', chooseMatch: 'Elegir coincidencia', chooseMatchDescription: 'Seleccioná la película correcta. La ficha y el póster se guardarán en tu biblioteca.',
    localMovies: 'películas locales', folderConnected: 'carpeta conectada', foldersConnected: 'carpetas conectadas', noFolders: 'Todavía no agregaste carpetas', localArchive: 'Tu archivo vive en esta computadora.',
    pendingKicker: 'PRÓXIMAS FUNCIONES', pendingTitle: 'Pendientes', watchedKicker: 'DIARIO DE CINE', watchedTitle: 'Películas vistas', favoritesKicker: 'SELECCIÓN PERSONAL', favoritesTitle: 'Favoritas', noFileKicker: 'CATÁLOGO', noFileTitle: 'Sin archivo local',
    allKicker: 'EL ARCHIVO', allTitle: 'Todas las películas', emptySearchTitle: 'No encontramos películas con esa búsqueda.', emptySectionTitle: 'No hay películas en esta sección.',
    tryAnotherSearch: 'Probá con otro título, director o año.', noCategoryMovies: 'Cuando una película coincida con esta categoría, aparecerá acá.',
    posterArchive: 'CINEMATECA / ARCHIVO', localBadge: 'ARCHIVO LOCAL', catalogBadge: 'CATÁLOGO', seenBadge: 'VISTA', pendingBadge: 'PENDIENTE',
    noMovies: 'No hay películas en tu archivo.', noManualMatch: 'No se pudieron completar las fichas.', settingsSaved: 'Ajustes guardados.',
    checkingUpdates: 'Comprobando actualizaciones…', updateCheckStarted: 'Consulta iniciada. La aplicación te avisará si hay una versión nueva.', versionInstalled: 'Versión instalada: {version}',
    updateChecking: 'Comprobando si hay una versión nueva…', updateAvailable: 'Versión {version} encontrada. Descargando…', updateNone: 'Ya tenés la última versión.',
    updateDownloading: 'Descargando actualización: {percent}%', updateDownloaded: 'La versión {version} está lista para instalar.', updateError: 'No se pudo actualizar: {message}', updateUnknown: 'Estado de actualización desconocido.',
    updateReadyToast: 'La actualización está lista. Podés reiniciar para instalarla.', libraryUpdated: 'Biblioteca actualizada.', backupSaved: 'Respaldo guardado: {path}',
    appStartError: 'No se pudo iniciar la biblioteca.', errorUpdateCheck: 'No se pudo comprobar si hay actualizaciones.', errorVlc: 'No se pudo configurar VLC.'
  },
  en: {
    untitled: 'Untitled', collection: 'COLLECTION', library: 'Library', watchlist: 'Watchlist', watched: 'Watched', favorites: 'Favorites', noLocalFile: 'No local file',
    sources: 'SOURCES', importLetterboxd: 'Import Letterboxd', addFolder: 'Add folder', yourArchive: 'YOUR ARCHIVE', settings: 'Settings', exportBackup: 'Export backup',
    sidebarFootnote: 'A library to browse at your own pace.', myCollection: 'MY COLLECTION', searchPlaceholder: 'Search title, director, year…', rescanTitle: 'Rescan folders', refresh: 'Refresh',
    homeEyebrow: 'YOUR HOME CINEMATHEQUE', heroTitle: 'The films you <em>keep.</em>', heroDescription: 'A private library for your films, viewing history and next discoveries.',
    addMovies: 'Add movies', importLetterboxdData: 'Import Letterboxd data', titles: 'TITLES', toWatch: 'TO WATCH', statNoteDefault: 'Your collection, without algorithms.',
    enrich: 'Fill in details', enrichTitle: 'Automatically find missing posters and movie details on TMDB', sortMovies: 'Sort movies', sortAdded: 'Recently added', sortTitle: 'Title A–Z',
    sortYearDesc: 'Year: newest first', sortYearAsc: 'Year: oldest first', sortRating: 'Your rating', posterView: 'Poster view', listView: 'List view', queryingTmdb: 'Contacting TMDB…',
    emptyTitle: 'There are no films in your archive yet.', emptyCopy: 'Add a folder from your computer to get started. Video files will be detected automatically.', chooseFolder: 'Choose folder',
    filesStayLocal: 'Your files stay on your computer.', movieDetails: 'Movie details', close: 'Close', linkedTmdb: 'TMDB-LINKED DETAILS', movieSheet: 'MOVIE DETAILS',
    originalTitle: 'Original title: {title}', noOverview: 'There is no synopsis for this film yet. Search TMDB to add its description, poster and technical details.',
    director: 'DIRECTOR', release: 'RELEASE', runtime: 'RUNTIME', yourLetterboxdRating: 'Your Letterboxd rating', noImportedRating: 'No Letterboxd rating imported',
    playVlc: '▶ Play with VLC', noLocalAssociated: 'No local file associated', markWatched: '✓ Mark as watched', markUnwatched: '✓ Watched', favorite: '♡ Favorite', inFavorites: '♥ In favorites',
    openLetterboxd: 'Open in Letterboxd ↗', notLinkedLetterboxd: 'Not linked to Letterboxd', localFile: 'LOCAL FILE', noLocalMovieFile: 'This film has no local file associated with it.', showInFolder: 'Show in folder',
    yourLetterboxdReview: 'YOUR LETTERBOXD REVIEW', errorSaveChange: 'Could not save the change.', folderAdded: 'Folder added. {count} local films in your archive.', errorReadFolder: 'Could not read the folder.',
    importCompleted: 'Import complete: {count} records processed.', errorImportLetterboxd: 'Could not import Letterboxd data.', foundSheet: 'Details found', noSafeMatch: 'No confident match', queryError: 'Query error',
    progressCount: '{index} / {total} · {matched} completed', searchProgress: 'Searching {index}/{total}…', autoSheetsFailed: 'Could not complete movie details automatically.',
    autoCompleting: 'Automatically filling in details…', preparing: 'Preparing…', autoSearchMissing: 'Automatically searching for films that need details…', preparingSearch: 'Preparing movie search…',
    processFinished: 'Process complete', enrichmentSummary: '{matched} completed · {unresolved} without a confident match · {errors} errors', enrichmentToast: 'TMDB: {matched} details completed; {unresolved} without a confident match; {errors} errors.',
    completeSheets: 'Fill in details', searchTmdb: 'Find on TMDB', searching: 'Searching…', matchesFor: 'Matches: {title}', unknownYear: 'Unknown year', noOverviewAvailable: 'No synopsis available.',
    noMatch: 'No matches found. Try editing the title or searching for another film.', errorSearchTmdb: 'Could not search TMDB.', linkedTmdbToast: 'TMDB details linked to this film.',
    errorSaveTmdb: 'Could not save the movie details.', vlcAuto: 'VLC: automatic detection', preferences: 'PREFERENCES', language: 'LANGUAGE', player: 'PLAYER',
    playerDescription: 'The app opens video files with VLC Media Player installed on your computer.', chooseVlc: 'Select vlc.exe', tmdbTokenDescription: 'Use this token to add synopses, posters, genres, directors and runtimes. Save it, then use “Fill in details” to process your collection automatically. The token is stored locally on your computer.',
    tokenPlaceholder: 'Paste your API Read Access Token here', tmdbTokenHelp: 'You can obtain it free for non-commercial use in', tmdbSettings: 'your TMDB settings', saveSettings: 'Save settings', updates: 'UPDATES',
    updatesOnStartup: 'Updates are checked automatically at startup.', checkUpdates: 'Check for updates', aboutCredits: 'ABOUT & CREDITS', tmdbDataSource: 'Film data and images provided by TMDB.',
    tmdbDisclaimer: 'This product uses the TMDB API but is not endorsed or certified by TMDB.', tmdbDrawerCredit: 'Film data and images are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.', tmdbSite: 'The Movie Database', offlineNote: 'TMDB is optional. Your local library and Letterboxd imports work without a TMDB account.',
    linkMetadata: 'LINK MOVIE DATA', chooseMatch: 'Choose a match', chooseMatchDescription: 'Select the correct film. Its details and poster will be saved to your library.',
    localMovies: 'local films', folderConnected: 'folder connected', foldersConnected: 'folders connected', noFolders: 'You have not added any folders yet', localArchive: 'Your archive lives on this computer.',
    pendingKicker: 'UP NEXT', pendingTitle: 'Watchlist', watchedKicker: 'FILM DIARY', watchedTitle: 'Watched films', favoritesKicker: 'PERSONAL SELECTION', favoritesTitle: 'Favorites', noFileKicker: 'CATALOG', noFileTitle: 'No local file',
    allKicker: 'THE ARCHIVE', allTitle: 'All films', emptySearchTitle: 'No films match your search.', emptySectionTitle: 'There are no films in this section.',
    tryAnotherSearch: 'Try another title, director or year.', noCategoryMovies: 'Films matching this category will appear here.',
    posterArchive: 'CINEMATHEQUE / ARCHIVE', localBadge: 'LOCAL FILE', catalogBadge: 'CATALOG', seenBadge: 'WATCHED', pendingBadge: 'PENDING',
    noMovies: 'There are no films in your archive.', noManualMatch: 'Movie details could not be completed.', settingsSaved: 'Settings saved.',
    checkingUpdates: 'Checking for updates…', updateCheckStarted: 'Check started. The app will let you know if a new version is available.', versionInstalled: 'Installed version: {version}',
    updateChecking: 'Checking for a new version…', updateAvailable: 'Version {version} found. Downloading…', updateNone: 'You already have the latest version.',
    updateDownloading: 'Downloading update: {percent}%', updateDownloaded: 'Version {version} is ready to install.', updateError: 'Could not update: {message}', updateUnknown: 'Unknown update status.',
    updateReadyToast: 'The update is ready. Restart to install it.', libraryUpdated: 'Library updated.', backupSaved: 'Backup saved: {path}',
    appStartError: 'Could not start the library.', errorUpdateCheck: 'Could not check for updates.', errorVlc: 'Could not configure VLC.'
  }
};

function t(key, values = {}) {
  const template = (I18N[state.language] && I18N[state.language][key]) || I18N.es[key] || key;
  return Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), template);
}

function localizedError(error, fallback) {
  const message = error && error.message ? error.message : fallback;
  if (state.language !== 'en' || !message) return message;
  const exact = new Map([
    ['Esta película no tiene un archivo local asociado.', 'This film has no local file associated with it.'],
    ['No se encuentra el archivo. Volvé a escanear la carpeta donde está guardado.', 'The file could not be found. Rescan the folder where it is stored.'],
    ['No encuentro VLC. En Ajustes, seleccioná el archivo vlc.exe.', 'VLC could not be found. Select vlc.exe in Settings.'],
    ['El token de TMDB no es válido.', 'The TMDB token is invalid.'],
    ['Primero agregá tu token de lectura de TMDB en Ajustes.', 'Add your TMDB Read Access Token in Settings first.'],
    ['No encontré esa película en la biblioteca.', 'That film could not be found in the library.']
  ]);
  if (exact.has(message)) return exact.get(message);
  const tmdbStatus = message.match(/^TMDB respondió con el error (\d+)\.$/);
  if (tmdbStatus) return `TMDB returned error ${tmdbStatus[1]}.`;
  if (message.startsWith('No pude abrir VLC: ')) return message.replace('No pude abrir VLC: ', 'Could not open VLC: ');
  return message;
}

function applyTranslations() {
  document.documentElement.lang = state.language;
  document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => { element.innerHTML = t(element.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => { element.title = t(element.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => { element.setAttribute('aria-label', t(element.dataset.i18nAria)); });
  const search = $('search-input');
  if (search) search.placeholder = t('searchPlaceholder');
}

const $ = (id) => document.getElementById(id);
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const movieTitle = (movie) => movie.displayTitle || movie.title || t('untitled');
const localPaths = (movie) => movie.localPaths || (movie.localPath ? [movie.localPath] : []);
const hasLocalFile = (movie) => localPaths(movie).length > 0;
const posterUrl = (path, size = 'w500') => path ? `https://image.tmdb.org/t/p/${size}${path}` : '';
let toastTimer;
let metadataRunActive = false;

function notify(message, type = 'success') {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.toggle('error', type === 'error');
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

function getPendingCount() {
  return state.library.movies.filter((movie) => !movie.watched && (movie.watchlist || hasLocalFile(movie))).length;
}

function getMoviesForView() {
  let movies = [...(state.library.movies || [])];
  if (state.filter === 'pending') movies = movies.filter((movie) => !movie.watched && (movie.watchlist || hasLocalFile(movie)));
  if (state.filter === 'watched') movies = movies.filter((movie) => movie.watched);
  if (state.filter === 'favorites') movies = movies.filter((movie) => movie.favorite);
  if (state.filter === 'no-file') movies = movies.filter((movie) => !hasLocalFile(movie));
  const query = state.query.trim().toLocaleLowerCase(state.language === 'en' ? 'en' : 'es');
  if (query) {
    movies = movies.filter((movie) => {
      const haystack = [movieTitle(movie), movie.title, movie.originalTitle, movie.year, movie.director, movie.overview, ...(movie.genres || []), ...(movie.tags || [])].join(' ').toLocaleLowerCase(state.language === 'en' ? 'en' : 'es');
      return haystack.includes(query);
    });
  }
  movies.sort((a, b) => {
    if (state.sort === 'title') return movieTitle(a).localeCompare(movieTitle(b), state.language === 'en' ? 'en' : 'es');
    if (state.sort === 'year-desc') return (b.year || 0) - (a.year || 0);
    if (state.sort === 'year-asc') return (a.year || 9999) - (b.year || 9999);
    if (state.sort === 'rating') return (b.rating || 0) - (a.rating || 0);
    return String(b.addedAt || b.importedAt || b.id).localeCompare(String(a.addedAt || a.importedAt || a.id));
  });
  return movies;
}

function renderCounts() {
  const movies = state.library.movies || [];
  const values = {
    all: movies.length,
    pending: getPendingCount(),
    watched: movies.filter((movie) => movie.watched).length,
    favorites: movies.filter((movie) => movie.favorite).length,
    'no-file': movies.filter((movie) => !hasLocalFile(movie)).length
  };
  for (const [filter, count] of Object.entries(values)) {
    const node = $(`count-${filter}`);
    if (node) node.textContent = count;
  }
  $('storage-count').innerHTML = `${movies.filter(hasLocalFile).length} <span>${t('localMovies')}</span>`;
  const folders = state.library.folders || [];
  $('storage-caption').textContent = folders.length ? `${folders.length} ${folders.length === 1 ? t('folderConnected') : t('foldersConnected')}` : t('noFolders');
  $('stat-total').textContent = movies.length;
  $('stat-watched').textContent = values.watched;
  $('stat-pending').textContent = values.pending;
  $('stat-note').textContent = folders.length ? t('localArchive') : t('statNoteDefault');
}

function setSectionHeading() {
  const labels = {
    all: [t('allKicker'), t('allTitle')],
    pending: [t('pendingKicker'), t('pendingTitle')],
    watched: [t('watchedKicker'), t('watchedTitle')],
    favorites: [t('favoritesKicker'), t('favoritesTitle')],
    'no-file': [t('noFileKicker'), t('noFileTitle')]
  };
  const [kicker, title] = labels[state.filter];
  $('section-kicker').textContent = kicker;
  $('section-title').innerHTML = `${title} <span id="visible-count">${getMoviesForView().length}</span>`;
  $('current-view').textContent = title;
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.filter === state.filter));
}

function posterMarkup(movie, index, large = false) {
  const image = posterUrl(movie.posterPath, large ? 'w780' : 'w500');
  const title = movieTitle(movie);
  if (image) {
    return `<img src="${escapeHtml(image)}" alt="${escapeHtml(title)} ${state.language === 'en' ? 'poster' : 'póster'}" loading="lazy">`;
  }
  return `<div class="poster-placeholder" data-tone="${index % 6}"><div class="poster-topline">${t('posterArchive')}</div><span class="poster-monogram">${escapeHtml((title[0] || 'C').toUpperCase())}</span><div class="poster-title">${escapeHtml(title)}</div><div class="poster-bottomline">${escapeHtml(movie.year || 'FILM')}</div></div>`;
}

function renderGrid() {
  const grid = $('movie-grid');
  const movies = getMoviesForView();
  grid.classList.toggle('list-mode', state.listMode);
  $('grid-view').classList.toggle('active', !state.listMode);
  $('list-view').classList.toggle('active', state.listMode);
  $('visible-count').textContent = movies.length;
  if (!movies.length) {
    grid.innerHTML = '';
    $('empty-state').classList.remove('hidden');
    const hasAny = (state.library.movies || []).length > 0;
    if (!hasAny) {
      $('empty-title').textContent = t('emptyTitle');
      $('empty-copy').textContent = t('emptyCopy');
      $('empty-add-folder').classList.remove('hidden');
    } else {
      $('empty-title').textContent = state.query ? t('emptySearchTitle') : t('emptySectionTitle');
      $('empty-copy').textContent = state.query ? t('tryAnotherSearch') : t('noCategoryMovies');
      $('empty-add-folder').classList.add('hidden');
    }
    return;
  }
  $('empty-state').classList.add('hidden');
  grid.innerHTML = movies.map((movie, index) => {
    const badges = [movie.watched ? `<span class="tiny-badge">${t('seenBadge')}</span>` : (movie.watchlist ? `<span class="tiny-badge">${t('pendingBadge')}</span>` : '')];
    if (movie.rating) badges.push(`<span class="tiny-badge rating">★ ${escapeHtml(movie.rating)}</span>`);
    return `<article class="movie-card" data-id="${escapeHtml(movie.id)}" tabindex="0" role="button" aria-label="${state.language === 'en' ? 'Open details for' : 'Abrir ficha de'} ${escapeHtml(movieTitle(movie))}">
      <div class="poster">${posterMarkup(movie, index)}<div class="card-badges">${badges.join('')}</div></div>
      <div class="card-info"><div class="card-title">${escapeHtml(movieTitle(movie))}</div><div class="card-subline"><span>${escapeHtml(movie.year || t('unknownYear'))}</span><span class="${hasLocalFile(movie) ? 'card-local' : ''}">${hasLocalFile(movie) ? t('localBadge') : t('catalogBadge')}</span></div></div>
    </article>`;
  }).join('');
  grid.querySelectorAll('.movie-card .poster img').forEach((img) => img.addEventListener('error', () => {
    const title = img.alt.replace(state.language === 'en' ? / poster$/ : / póster$/, '');
    const fallback = document.createElement('div');
    fallback.className = 'poster-placeholder';
    fallback.dataset.tone = '2';
    fallback.innerHTML = `<span class="poster-monogram">${escapeHtml((title[0] || 'C').toUpperCase())}</span>`;
    img.replaceWith(fallback);
  }, { once: true }));
  grid.querySelectorAll('.movie-card').forEach((card) => {
    const open = () => openDetail(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
}

function renderAll() {
  renderCounts();
  setSectionHeading();
  renderGrid();
}

function showDrawer() {
  $('drawer-backdrop').classList.remove('hidden');
  $('detail-drawer').classList.remove('hidden');
}
function closeDrawer() {
  $('drawer-backdrop').classList.add('hidden');
  $('detail-drawer').classList.add('hidden');
  state.selectedId = null;
}

function currentMovie() {
  return (state.library.movies || []).find((movie) => movie.id === state.selectedId);
}

function renderDetail() {
  const movie = currentMovie();
  if (!movie) return;
  const hero = $('detail-hero');
  const backdrop = posterUrl(movie.backdropPath, 'w1280') || posterUrl(movie.posterPath, 'w780');
  hero.style.backgroundImage = backdrop ? `linear-gradient(0deg,#191b1e 0%,transparent 90%),url("${backdrop}")` : '';
  $('detail-title').textContent = movieTitle(movie);
  $('detail-overline').textContent = movie.tmdbId ? t('linkedTmdb') : t('movieSheet');
  $('detail-meta').innerHTML = [movie.year, movie.originalTitle && movie.originalTitle !== movieTitle(movie) ? t('originalTitle', { title: escapeHtml(movie.originalTitle) }) : '', movie.runtime ? `${movie.runtime} min` : ''].filter(Boolean).map((value) => `<span>${escapeHtml(value)}</span>`).join('<span>·</span>');
  $('detail-tags').innerHTML = (movie.genres || []).slice(0, 5).map((genre) => `<span class="detail-tag">${escapeHtml(genre)}</span>`).join('');
  $('detail-overview').textContent = movie.overview || t('noOverview');
  const facts = [];
  if (movie.director) facts.push(`<div class="fact"><strong>${escapeHtml(movie.director)}</strong><span>${t('director')}</span></div>`);
  if (movie.year) facts.push(`<div class="fact"><strong>${escapeHtml(movie.year)}</strong><span>${t('release')}</span></div>`);
  if (movie.runtime) facts.push(`<div class="fact"><strong>${escapeHtml(movie.runtime)} min</strong><span>${t('runtime')}</span></div>`);
  $('detail-facts').innerHTML = facts.join('');
  $('detail-rating-row').innerHTML = movie.rating ? `<span class="detail-rating-stars">★</span><strong>${escapeHtml(movie.rating)} / 5</strong><span>${t('yourLetterboxdRating')}</span>` : `<span>${t('noImportedRating')}</span>`;
  $('detail-play').disabled = !hasLocalFile(movie);
  $('detail-play').textContent = hasLocalFile(movie) ? t('playVlc') : t('noLocalAssociated');
  $('toggle-watched').classList.toggle('active', !!movie.watched);
  $('toggle-watched').innerHTML = movie.watched ? `<span>✓</span> ${t('markUnwatched')}` : `<span>✓</span> ${t('markWatched')}`;
  $('toggle-favorite').classList.toggle('active', !!movie.favorite);
  $('toggle-favorite').innerHTML = movie.favorite ? `<span>♥</span> ${t('inFavorites')}` : `<span>♡</span> ${t('favorite')}`;
  $('detail-letterboxd').disabled = !movie.letterboxdUri;
  $('detail-letterboxd').textContent = movie.letterboxdUri ? t('openLetterboxd') : t('notLinkedLetterboxd');
  $('local-file-list').innerHTML = hasLocalFile(movie) ? localPaths(movie).map((filePath) => `<div class="file-row"><span>▣</span><span class="file-row-name" title="${escapeHtml(filePath)}">${escapeHtml(filePath.split(/[\\/]/).pop())}</span><button data-path="${escapeHtml(filePath)}" title="${t('showInFolder')}">↗</button></div>`).join('') : `<div class="file-row">${t('noLocalMovieFile')}</div>`;
  $('local-file-list').querySelectorAll('button[data-path]').forEach((button) => button.addEventListener('click', () => window.cineteca.openFolder(button.dataset.path)));
  const review = movie.review || (movie.diary || []).map((entry) => entry.review).filter(Boolean).slice(-1)[0] || '';
  $('personal-review').classList.toggle('hidden', !review);
  $('review-text').textContent = review;
}

function openDetail(id) {
  state.selectedId = id;
  renderDetail();
  showDrawer();
}

async function replaceLibrary(nextLibrary) {
  if (!nextLibrary) return;
  state.library = nextLibrary;
  renderAll();
  if (state.selectedId) {
    if (currentMovie()) renderDetail(); else closeDrawer();
  }
}

async function updateSelected(fields) {
  const movie = currentMovie();
  if (!movie) return;
  try {
    const next = await window.cineteca.updateMovie({ ...movie, ...fields });
    await replaceLibrary(next);
  } catch (error) {
    notify(localizedError(error, t('errorSaveChange')), 'error');
  }
}

async function chooseFolder() {
  try {
    const next = await window.cineteca.addFolder();
    if (next) {
      await replaceLibrary(next);
      const localCount = next.movies.filter(hasLocalFile).length;
      notify(t('folderAdded', { count: localCount }));
      await maybeAutoEnrichMetadata();
    }
  } catch (error) { notify(localizedError(error, t('errorReadFolder')), 'error'); }
}

async function importLetterboxd() {
  try {
    const result = await window.cineteca.importLetterboxd();
    if (result) {
      await replaceLibrary(result.library);
      notify(t('importCompleted', { count: result.rowsImported }));
      await maybeAutoEnrichMetadata();
    }
  } catch (error) { notify(localizedError(error, t('errorImportLetterboxd')), 'error'); }
}

function setMetadataProgress(data) {
  const progress = $('metadata-progress');
  if (!data.total) return;
  progress.classList.remove('hidden');
  const percent = Math.min(100, Math.round((data.index / data.total) * 100));
  $('metadata-progress-label').textContent = data.title
    ? `TMDB · ${data.status === 'matched' ? t('foundSheet') : data.status === 'unresolved' ? t('noSafeMatch') : t('queryError')} · ${data.title}`
    : t('queryingTmdb');
  $('metadata-progress-count').textContent = t('progressCount', { index: data.index, total: data.total, matched: data.matched });
  $('metadata-progress-bar').style.width = `${percent}%`;
  $('enrich-metadata').textContent = t('searchProgress', { index: data.index, total: data.total });
}

function hasUnprocessedMetadata() {
  return (state.library.movies || []).some((movie) => {
    const hasCoreMetadata = Boolean(movie.tmdbId && movie.overview && movie.posterPath);
    if (hasCoreMetadata) return false;
    return !['matched', 'unresolved', 'error'].includes(movie.tmdbLookupStatus);
  });
}

async function maybeAutoEnrichMetadata() {
  if (metadataRunActive || !hasUnprocessedMetadata()) return;
  try {
    const settings = await window.cineteca.getSettings();
    if (!settings.tmdbToken) return;
    await enrichAllMetadata({ automatic: true });
  } catch (error) {
    notify(localizedError(error, t('autoSheetsFailed')), 'error');
  }
}

async function enrichAllMetadata({ automatic = false } = {}) {
  if (metadataRunActive) return;
  metadataRunActive = true;
  const button = $('enrich-metadata');
  button.disabled = true;
  button.textContent = automatic ? t('autoCompleting') : t('preparing');
  $('metadata-progress').classList.remove('hidden');
  $('metadata-progress-label').textContent = automatic
    ? t('autoSearchMissing')
    : t('preparingSearch');
  $('metadata-progress-count').textContent = '';
  $('metadata-progress-bar').style.width = '0%';
  try {
    // El botón manual permite volver a intentar también las coincidencias dudosas.
    const result = await window.cineteca.enrichAllTmdb({ retryUnresolved: !automatic });
    await replaceLibrary(result.library);
    $('metadata-progress-bar').style.width = '100%';
    $('metadata-progress-label').textContent = t('processFinished');
    $('metadata-progress-count').textContent = t('enrichmentSummary', result);
    if (result.total > 0) {
      notify(t('enrichmentToast', result));
    }
  } catch (error) {
    notify(localizedError(error, t('noManualMatch')), 'error');
    if ((error.message || '').toLowerCase().includes('token')) openSettings();
  } finally {
    metadataRunActive = false;
    button.disabled = false;
    button.textContent = t('completeSheets');
  }
}

async function searchTmdbForSelected() {
  const movie = currentMovie();
  if (!movie) return;
  try {
    $('detail-tmdb').disabled = true;
    $('detail-tmdb').textContent = t('searching');
    const results = await window.cineteca.searchTmdb(movie.title || movieTitle(movie), movie.year);
    $('detail-tmdb').disabled = false;
    $('detail-tmdb').textContent = t('searchTmdb');
    $('tmdb-modal-title').textContent = t('matchesFor', { title: movieTitle(movie) });
    $('tmdb-results').innerHTML = results.length ? results.map((result) => {
      const year = result.release_date ? result.release_date.slice(0, 4) : t('unknownYear');
      const image = posterUrl(result.poster_path, 'w185');
      return `<button class="tmdb-result" data-tmdb-id="${result.id}">
        ${image ? `<img src="${escapeHtml(image)}" alt="" />` : `<div class="tmdb-result-placeholder">${escapeHtml((result.title || 'C')[0])}</div>`}
        <div><div class="tmdb-result-title">${escapeHtml(result.title || t('untitled'))}</div><div class="tmdb-result-sub">${escapeHtml(year)}${result.original_title && result.original_title !== result.title ? ` · ${escapeHtml(result.original_title)}` : ''}</div><div class="tmdb-result-overview">${escapeHtml(result.overview || t('noOverviewAvailable'))}</div></div>
      </button>`;
    }).join('') : `<div class="modal-intro">${t('noMatch')}</div>`;
    $('tmdb-results').querySelectorAll('[data-tmdb-id]').forEach((button) => button.addEventListener('click', () => applyTmdbResult(Number(button.dataset.tmdbId))));
    $('tmdb-modal').classList.remove('hidden');
  } catch (error) {
    $('detail-tmdb').disabled = false;
    $('detail-tmdb').textContent = t('searchTmdb');
    notify(localizedError(error, t('errorSearchTmdb')), 'error');
    if ((error.message || '').includes('token')) openSettings();
  }
}

async function applyTmdbResult(movieId) {
  try {
    const details = await window.cineteca.getTmdbDetails(movieId);
    const movie = currentMovie();
    if (!movie) return;
    const next = await window.cineteca.updateMovie({
      ...movie,
      tmdbId: details.tmdbId,
      displayTitle: details.title,
      originalTitle: details.originalTitle,
      year: movie.year || details.year,
      overview: details.overview,
      posterPath: details.posterPath,
      backdropPath: details.backdropPath,
      genres: details.genres,
      director: details.director,
      runtime: details.runtime,
      tmdbLookupStatus: 'matched',
      tmdbLookupAttemptedAt: new Date().toISOString()
    });
    $('tmdb-modal').classList.add('hidden');
    await replaceLibrary(next);
    notify(t('linkedTmdbToast'));
  } catch (error) { notify(localizedError(error, t('errorSaveTmdb')), 'error'); }
}

async function openSettings() {
  const settings = await window.cineteca.getSettings();
  $('tmdb-token').value = settings.tmdbToken || '';
  $('language-select').value = settings.language === 'en' ? 'en' : 'es';
  $('vlc-status').textContent = settings.vlcPath ? `VLC: ${settings.vlcPath}` : t('vlcAuto');
  $('settings-modal').classList.remove('hidden');
}

function closeModal(id) { $(id).classList.add('hidden'); }

function renderUpdateStatus(update) {
  const status = $('update-status');
  if (!status || !update) return;
  const messages = {
    checking: t('updateChecking'),
    available: t('updateAvailable', { version: update.version || (state.language === 'en' ? 'new' : 'nueva') }),
    'not-available': t('updateNone'),
    downloading: t('updateDownloading', { percent: update.percent || 0 }),
    downloaded: t('updateDownloaded', { version: update.version || (state.language === 'en' ? 'new' : 'nueva') }),
    error: t('updateError', { message: update.message || (state.language === 'en' ? 'unknown error' : 'error desconocido') })
  };
  status.textContent = messages[update.status] || t('updateUnknown');
  if (update.status === 'downloaded') notify(t('updateReadyToast'));
}

async function initialize() {
  applyTranslations();
  try {
    state.library = await window.cineteca.getLibrary();
    const settings = await window.cineteca.getSettings();
    state.language = settings.language === 'en' ? 'en' : 'es';
    applyTranslations();
    $('language-select').value = state.language;
    renderAll();
    $('vlc-status').textContent = settings.vlcPath ? `VLC: ${settings.vlcPath}` : t('vlcAuto');
    const appVersion = await window.cineteca.getAppVersion();
    $('app-version').textContent = t('versionInstalled', { version: appVersion });
    const footerBrand = document.querySelector('.app-footer span:first-child');
    if (footerBrand) footerBrand.innerHTML = `CINEMATEQUITA <b>·</b> ${escapeHtml(appVersion)}`;
    window.cineteca.onUpdateStatus(renderUpdateStatus);
  } catch (error) { notify(localizedError(error, t('appStartError')), 'error'); }

  document.querySelectorAll('.nav-item').forEach((button) => button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    renderAll();
  }));
  $('search-input').addEventListener('input', (event) => { state.query = event.target.value; renderAll(); });
  $('sort-select').addEventListener('change', (event) => { state.sort = event.target.value; renderGrid(); });
  $('grid-view').addEventListener('click', () => { state.listMode = false; renderGrid(); });
  $('list-view').addEventListener('click', () => { state.listMode = true; renderGrid(); });
  $('add-folder').addEventListener('click', chooseFolder);
  $('add-folder-side').addEventListener('click', chooseFolder);
  $('welcome-add-folder').addEventListener('click', chooseFolder);
  $('empty-add-folder').addEventListener('click', chooseFolder);
  $('rescan-button').addEventListener('click', async () => {
    try {
      await replaceLibrary(await window.cineteca.rescan());
      notify(t('libraryUpdated'));
      await maybeAutoEnrichMetadata();
    } catch (error) { notify(localizedError(error, t('libraryUpdated')), 'error'); }
  });
  $('import-letterboxd').addEventListener('click', importLetterboxd);
  $('enrich-metadata').addEventListener('click', enrichAllMetadata);
  window.cineteca.onTmdbProgress(setMetadataProgress);
  $('welcome-import').addEventListener('click', importLetterboxd);
  $('open-settings').addEventListener('click', openSettings);
  $('check-updates').addEventListener('click', async () => {
    const button = $('check-updates');
    const status = $('update-status');
    button.disabled = true;
    status.textContent = t('checkingUpdates');
    try {
      const result = await window.cineteca.checkForUpdates();
      if (!result.ok) status.textContent = result.message;
      else status.textContent = t('updateCheckStarted');
    } catch (error) {
      status.textContent = localizedError(error, t('errorUpdateCheck'));
    } finally {
      button.disabled = false;
    }
  });

  $('drawer-close').addEventListener('click', closeDrawer);
  $('drawer-backdrop').addEventListener('click', closeDrawer);
  document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.closeModal)));
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => backdrop.addEventListener('click', (event) => { if (event.target === backdrop) backdrop.classList.add('hidden'); }));
  $('detail-play').addEventListener('click', async () => {
    const movie = currentMovie();
    if (!movie || !hasLocalFile(movie)) return;
    const result = await window.cineteca.play(localPaths(movie)[0]);
    if (!result.ok) notify(result.message, 'error');
  });
  $('detail-tmdb').addEventListener('click', searchTmdbForSelected);
  $('detail-letterboxd').addEventListener('click', async () => {
    const movie = currentMovie();
    if (movie?.letterboxdUri) await window.cineteca.openExternal(movie.letterboxdUri);
  });
  $('toggle-watched').addEventListener('click', () => updateSelected({ watched: !currentMovie()?.watched }));
  $('toggle-favorite').addEventListener('click', () => updateSelected({ favorite: !currentMovie()?.favorite }));
  $('choose-vlc').addEventListener('click', async () => {
    const settings = await window.cineteca.chooseVlc();
    if (settings) $('vlc-status').textContent = `VLC: ${settings.vlcPath}`;
  });
  $('language-select').addEventListener('change', async (event) => {
    const nextLanguage = event.target.value === 'en' ? 'en' : 'es';
    try {
      await window.cineteca.saveLanguage(nextLanguage);
      state.language = nextLanguage;
      applyTranslations();
      renderAll();
      if (state.selectedId) renderDetail();
      $('language-select').value = nextLanguage;
      const savedSettings = await window.cineteca.getSettings();
      $('vlc-status').textContent = savedSettings.vlcPath ? `VLC: ${savedSettings.vlcPath}` : t('vlcAuto');
      notify(t('settingsSaved'));
    } catch (error) {
      notify(localizedError(error, t('errorSaveChange')), 'error');
      event.target.value = state.language;
    }
  });

  $('save-settings').addEventListener('click', async () => {
    try {
      await window.cineteca.saveTmdbToken($('tmdb-token').value);
      closeModal('settings-modal');
      notify(t('settingsSaved'));
      await maybeAutoEnrichMetadata();
    } catch (error) { notify(localizedError(error, t('errorSaveChange')), 'error'); }
  });
  $('tmdb-link').addEventListener('click', (event) => { event.preventDefault(); window.cineteca.openExternal('https://www.themoviedb.org/settings/api'); });
  $('tmdb-brand-link').addEventListener('click', (event) => { event.preventDefault(); window.cineteca.openExternal('https://www.themoviedb.org'); });
  $('export-backup').addEventListener('click', async () => {
    const filePath = await window.cineteca.exportBackup();
    if (filePath) notify(t('backupSaved', { path: filePath }));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
      closeModal('settings-modal');
      closeModal('tmdb-modal');
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
      event.preventDefault();
      $('search-input').focus();
    }
  });

  // Al abrir la aplicación, completar las películas nuevas o todavía no procesadas.
  await maybeAutoEnrichMetadata();
}

window.addEventListener('DOMContentLoaded', initialize);
