const state = {
  library: { folders: [], movies: [] },
  filter: 'all',
  query: '',
  sort: 'added',
  listMode: false,
  selectedId: null,
  tmdbMovieId: null
};

const $ = (id) => document.getElementById(id);
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const movieTitle = (movie) => movie.displayTitle || movie.title || 'Sin título';
const localPaths = (movie) => movie.localPaths || (movie.localPath ? [movie.localPath] : []);
const hasLocalFile = (movie) => localPaths(movie).length > 0;
const posterUrl = (path, size = 'w500') => path ? `https://image.tmdb.org/t/p/${size}${path}` : '';
let toastTimer;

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
  const query = state.query.trim().toLocaleLowerCase('es');
  if (query) {
    movies = movies.filter((movie) => {
      const haystack = [movieTitle(movie), movie.title, movie.originalTitle, movie.year, movie.director, movie.overview, ...(movie.genres || []), ...(movie.tags || [])].join(' ').toLocaleLowerCase('es');
      return haystack.includes(query);
    });
  }
  movies.sort((a, b) => {
    if (state.sort === 'title') return movieTitle(a).localeCompare(movieTitle(b), 'es');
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
  $('storage-count').innerHTML = `${movies.filter(hasLocalFile).length} <span>películas locales</span>`;
  const folders = state.library.folders || [];
  $('storage-caption').textContent = folders.length ? `${folders.length} ${folders.length === 1 ? 'carpeta conectada' : 'carpetas conectadas'}` : 'Todavía no agregaste carpetas';
  $('stat-total').textContent = movies.length;
  $('stat-watched').textContent = values.watched;
  $('stat-pending').textContent = values.pending;
  $('stat-note').textContent = folders.length ? 'Tu archivo vive en esta computadora.' : 'Tu colección, sin algoritmos.';
}

function setSectionHeading() {
  const labels = {
    all: ['EL ARCHIVO', 'Todas las películas'],
    pending: ['PRÓXIMAS FUNCIONES', 'Pendientes'],
    watched: ['DIARIO DE CINE', 'Películas vistas'],
    favorites: ['SELECCIÓN PERSONAL', 'Favoritas'],
    'no-file': ['CATÁLOGO', 'Sin archivo local']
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
    return `<img src="${escapeHtml(image)}" alt="Póster de ${escapeHtml(title)}" loading="lazy">`;
  }
  return `<div class="poster-placeholder" data-tone="${index % 6}"><div class="poster-topline">CINETECA / ARCHIVO</div><span class="poster-monogram">${escapeHtml((title[0] || 'C').toUpperCase())}</span><div class="poster-title">${escapeHtml(title)}</div><div class="poster-bottomline">${escapeHtml(movie.year || 'FILM')}</div></div>`;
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
      $('empty-title').textContent = 'Todavía no hay películas en tu archivo.';
      $('empty-copy').textContent = 'Agregá una carpeta de tu computadora para empezar. Vamos a buscar los archivos de vídeo automáticamente.';
      $('empty-add-folder').classList.remove('hidden');
    } else {
      $('empty-title').textContent = state.query ? 'No encontramos películas con esa búsqueda.' : 'No hay películas en esta sección.';
      $('empty-copy').textContent = state.query ? 'Probá con otro título, director o año.' : 'Cuando una película coincida con esta categoría, aparecerá acá.';
      $('empty-add-folder').classList.add('hidden');
    }
    return;
  }
  $('empty-state').classList.add('hidden');
  grid.innerHTML = movies.map((movie, index) => {
    const badges = [movie.watched ? '<span class="tiny-badge">VISTA</span>' : (movie.watchlist ? '<span class="tiny-badge">PENDIENTE</span>' : '')];
    if (movie.rating) badges.push(`<span class="tiny-badge rating">★ ${escapeHtml(movie.rating)}</span>`);
    return `<article class="movie-card" data-id="${escapeHtml(movie.id)}" tabindex="0" role="button" aria-label="Abrir ficha de ${escapeHtml(movieTitle(movie))}">
      <div class="poster">${posterMarkup(movie, index)}<div class="card-badges">${badges.join('')}</div></div>
      <div class="card-info"><div class="card-title">${escapeHtml(movieTitle(movie))}</div><div class="card-subline"><span>${escapeHtml(movie.year || 'Año desconocido')}</span><span class="${hasLocalFile(movie) ? 'card-local' : ''}">${hasLocalFile(movie) ? 'ARCHIVO LOCAL' : 'CATÁLOGO'}</span></div></div>
    </article>`;
  }).join('');
  grid.querySelectorAll('.movie-card .poster img').forEach((img) => img.addEventListener('error', () => {
    const title = img.alt.replace(/^Póster de /, '');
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
  $('detail-overline').textContent = movie.tmdbId ? 'FICHA VINCULADA A TMDB' : 'FICHA DE PELÍCULA';
  $('detail-meta').innerHTML = [movie.year, movie.originalTitle && movie.originalTitle !== movieTitle(movie) ? `Título original: ${escapeHtml(movie.originalTitle)}` : '', movie.runtime ? `${movie.runtime} min` : ''].filter(Boolean).map((value) => `<span>${escapeHtml(value)}</span>`).join('<span>·</span>');
  $('detail-tags').innerHTML = (movie.genres || []).slice(0, 5).map((genre) => `<span class="detail-tag">${escapeHtml(genre)}</span>`).join('');
  $('detail-overview').textContent = movie.overview || 'Todavía no hay una sinopsis para esta película. Podés buscar su ficha en TMDB para incorporar la descripción, el póster y los datos técnicos.';
  const facts = [];
  if (movie.director) facts.push(`<div class="fact"><strong>${escapeHtml(movie.director)}</strong><span>DIRECCIÓN</span></div>`);
  if (movie.year) facts.push(`<div class="fact"><strong>${escapeHtml(movie.year)}</strong><span>ESTRENO</span></div>`);
  if (movie.runtime) facts.push(`<div class="fact"><strong>${escapeHtml(movie.runtime)} min</strong><span>DURACIÓN</span></div>`);
  $('detail-facts').innerHTML = facts.join('');
  $('detail-rating-row').innerHTML = movie.rating ? `<span class="detail-rating-stars">★</span><strong>${escapeHtml(movie.rating)} / 5</strong><span>Tu puntuación en Letterboxd</span>` : '<span>Sin puntuación importada de Letterboxd</span>';
  $('detail-play').disabled = !hasLocalFile(movie);
  $('detail-play').textContent = hasLocalFile(movie) ? '▶ Reproducir con VLC' : 'Sin archivo local asociado';
  $('toggle-watched').classList.toggle('active', !!movie.watched);
  $('toggle-watched').innerHTML = movie.watched ? '<span>✓</span> Vista' : '<span>✓</span> Marcar como vista';
  $('toggle-favorite').classList.toggle('active', !!movie.favorite);
  $('toggle-favorite').innerHTML = movie.favorite ? '<span>♥</span> En favoritas' : '<span>♡</span> Favorita';
  $('detail-letterboxd').disabled = !movie.letterboxdUri;
  $('detail-letterboxd').textContent = movie.letterboxdUri ? 'Abrir en Letterboxd ↗' : 'No vinculada a Letterboxd';
  $('local-file-list').innerHTML = hasLocalFile(movie) ? localPaths(movie).map((filePath) => `<div class="file-row"><span>▣</span><span class="file-row-name" title="${escapeHtml(filePath)}">${escapeHtml(filePath.split(/[\\/]/).pop())}</span><button data-path="${escapeHtml(filePath)}" title="Mostrar en carpeta">↗</button></div>`).join('') : '<div class="file-row">Esta película no tiene un archivo local asociado.</div>';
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
    notify(error.message || 'No se pudo guardar el cambio.', 'error');
  }
}

async function chooseFolder() {
  try {
    const next = await window.cineteca.addFolder();
    if (next) {
      await replaceLibrary(next);
      const localCount = next.movies.filter(hasLocalFile).length;
      notify(`Carpeta agregada. ${localCount} películas locales en tu archivo.`);
    }
  } catch (error) { notify(error.message || 'No se pudo leer la carpeta.', 'error'); }
}

async function importLetterboxd() {
  try {
    const result = await window.cineteca.importLetterboxd();
    if (result) {
      await replaceLibrary(result.library);
      notify(`Importación completada: ${result.rowsImported} registros procesados.`);
    }
  } catch (error) { notify(error.message || 'No se pudo importar Letterboxd.', 'error'); }
}

function setMetadataProgress(data) {
  const progress = $('metadata-progress');
  if (!data.total) return;
  progress.classList.remove('hidden');
  const percent = Math.min(100, Math.round((data.index / data.total) * 100));
  $('metadata-progress-label').textContent = data.title
    ? `TMDB · ${data.status === 'matched' ? 'Ficha encontrada' : data.status === 'unresolved' ? 'Sin coincidencia segura' : 'Error de consulta'} · ${data.title}`
    : 'Consultando TMDB…';
  $('metadata-progress-count').textContent = `${data.index} / ${data.total} · ${data.matched} completadas`;
  $('metadata-progress-bar').style.width = `${percent}%`;
  $('enrich-metadata').textContent = `Buscando ${data.index}/${data.total}…`;
}

async function enrichAllMetadata() {
  const button = $('enrich-metadata');
  button.disabled = true;
  button.textContent = 'Preparando…';
  $('metadata-progress').classList.remove('hidden');
  $('metadata-progress-label').textContent = 'Preparando la búsqueda de películas…';
  $('metadata-progress-count').textContent = '';
  $('metadata-progress-bar').style.width = '0%';
  try {
    const result = await window.cineteca.enrichAllTmdb();
    await replaceLibrary(result.library);
    $('metadata-progress-bar').style.width = '100%';
    $('metadata-progress-label').textContent = 'Proceso terminado';
    $('metadata-progress-count').textContent = `${result.matched} completadas · ${result.unresolved} sin coincidencia segura · ${result.errors} errores`;
    notify(`TMDB: ${result.matched} fichas completadas; ${result.unresolved} sin coincidencia segura; ${result.errors} errores.`);
  } catch (error) {
    notify(error.message || 'No se pudieron completar las fichas.', 'error');
    if ((error.message || '').includes('token')) openSettings();
  } finally {
    button.disabled = false;
    button.textContent = 'Completar fichas';
  }
}

async function searchTmdbForSelected() {
  const movie = currentMovie();
  if (!movie) return;
  try {
    $('detail-tmdb').disabled = true;
    $('detail-tmdb').textContent = 'Buscando…';
    const results = await window.cineteca.searchTmdb(movie.title || movieTitle(movie), movie.year);
    $('detail-tmdb').disabled = false;
    $('detail-tmdb').textContent = 'Buscar ficha en TMDB';
    $('tmdb-modal-title').textContent = `Coincidencias: ${movieTitle(movie)}`;
    $('tmdb-results').innerHTML = results.length ? results.map((result) => {
      const year = result.release_date ? result.release_date.slice(0, 4) : 'Año desconocido';
      const image = posterUrl(result.poster_path, 'w185');
      return `<button class="tmdb-result" data-tmdb-id="${result.id}">
        ${image ? `<img src="${escapeHtml(image)}" alt="" />` : `<div class="tmdb-result-placeholder">${escapeHtml((result.title || 'C')[0])}</div>`}
        <div><div class="tmdb-result-title">${escapeHtml(result.title || 'Sin título')}</div><div class="tmdb-result-sub">${escapeHtml(year)}${result.original_title && result.original_title !== result.title ? ` · ${escapeHtml(result.original_title)}` : ''}</div><div class="tmdb-result-overview">${escapeHtml(result.overview || 'Sin sinopsis disponible.')}</div></div>
      </button>`;
    }).join('') : '<div class="modal-intro">No encontramos coincidencias. Probá editar el título o buscar otra película.</div>';
    $('tmdb-results').querySelectorAll('[data-tmdb-id]').forEach((button) => button.addEventListener('click', () => applyTmdbResult(Number(button.dataset.tmdbId))));
    $('tmdb-modal').classList.remove('hidden');
  } catch (error) {
    $('detail-tmdb').disabled = false;
    $('detail-tmdb').textContent = 'Buscar ficha en TMDB';
    notify(error.message || 'No se pudo consultar TMDB.', 'error');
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
      runtime: details.runtime
    });
    $('tmdb-modal').classList.add('hidden');
    await replaceLibrary(next);
    notify('Ficha de TMDB vinculada a la película.');
  } catch (error) { notify(error.message || 'No se pudo guardar la ficha.', 'error'); }
}

async function openSettings() {
  const settings = await window.cineteca.getSettings();
  $('tmdb-token').value = settings.tmdbToken || '';
  $('vlc-status').textContent = settings.vlcPath ? `VLC: ${settings.vlcPath}` : 'VLC: búsqueda automática';
  $('settings-modal').classList.remove('hidden');
}

function closeModal(id) { $(id).classList.add('hidden'); }

async function initialize() {
  try {
    state.library = await window.cineteca.getLibrary();
    renderAll();
    const settings = await window.cineteca.getSettings();
    $('vlc-status').textContent = settings.vlcPath ? `VLC: ${settings.vlcPath}` : 'VLC: búsqueda automática';
  } catch (error) { notify(error.message || 'No se pudo iniciar la biblioteca.', 'error'); }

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
    try { await replaceLibrary(await window.cineteca.rescan()); notify('Biblioteca actualizada.'); }
    catch (error) { notify(error.message || 'No se pudo actualizar.', 'error'); }
  });
  $('import-letterboxd').addEventListener('click', importLetterboxd);
  $('enrich-metadata').addEventListener('click', enrichAllMetadata);
  window.cineteca.onTmdbProgress(setMetadataProgress);
  $('welcome-import').addEventListener('click', importLetterboxd);
  $('open-settings').addEventListener('click', openSettings);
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
  $('save-settings').addEventListener('click', async () => {
    try {
      await window.cineteca.saveTmdbToken($('tmdb-token').value);
      closeModal('settings-modal');
      notify('Ajustes guardados.');
    } catch (error) { notify(error.message || 'No se pudieron guardar los ajustes.', 'error'); }
  });
  $('tmdb-link').addEventListener('click', (event) => { event.preventDefault(); window.cineteca.openExternal('https://www.themoviedb.org/settings/api'); });
  $('export-backup').addEventListener('click', async () => {
    const filePath = await window.cineteca.exportBackup();
    if (filePath) notify(`Respaldo guardado: ${filePath}`);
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
}

window.addEventListener('DOMContentLoaded', initialize);
