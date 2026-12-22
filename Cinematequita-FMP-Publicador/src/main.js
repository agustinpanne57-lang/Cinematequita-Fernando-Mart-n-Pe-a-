const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const fs = require('node:fs/promises');
const path = require('node:path');
const { spawn } = require('node:child_process');

const VIDEO_EXTENSIONS = new Set([
  '.mkv', '.mp4', '.avi', '.mov', '.wmv', '.m4v', '.webm', '.mpg', '.mpeg',
  '.m2ts', '.mts', '.ts', '.ogv', '.3gp', '.vob'
]);

// Keep the same data folder used by the earlier unpackaged version.
// This prevents the move to the Windows installer from creating an empty library.
app.setPath('userData', path.join(app.getPath('appData'), 'cineteca-personal'));

let mainWindow;
const dataDirectory = () => app.getPath('userData');
const libraryFile = () => path.join(dataDirectory(), 'library.json');
const settingsFile = () => path.join(dataDirectory(), 'settings.json');

async function readJson(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, value) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf8');
}

async function getLibrary() {
  return readJson(libraryFile(), { folders: [], movies: [], importedAt: null });
}

async function getSettings() {
  const stored = await readJson(settingsFile(), {});
  return { vlcPath: '', tmdbToken: '', language: 'es', ...stored };
}

function tmdbLanguage(settings) {
  return settings?.language === 'en' ? 'en-US' : 'es-AR';
}

function alternateTmdbLanguage(settings) {
  return settings?.language === 'en' ? 'es-AR' : 'en-US';
}

function normalizeTitle(value = '') {
  return String(value)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function titleFromFilename(filePath) {
  const base = path.basename(filePath, path.extname(filePath));
  const cleaned = base
    .replace(/[._]+/g, ' ')
    .replace(/\b(2160p|1080p|720p|480p|4k|uhd|bluray|blu ray|brrip|bdrip|webrip|web dl|hdtv|dvdrip|x264|x265|h264|h265|hevc|av1|aac|dts|proper|repack)\b/ig, ' ')
    .replace(/\b(yify|yts|rarbg|etrg|amzn|nf|hmax|dsnp)\b/ig, ' ')
    .replace(/-+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const yearMatch = cleaned.match(/\b(18\d{2}|19\d{2}|20\d{2})\b/);
  const year = yearMatch ? Number(yearMatch[1]) : null;
  let title = yearMatch ? cleaned.slice(0, yearMatch.index) : cleaned;
  title = title.replace(/[\[({].*$/, '').replace(/\s+/g, ' ').trim();
  if (!title) title = cleaned;
  return { title, year };
}

function stableMovieKey(title, year) {
  return `${normalizeTitle(title)}::${year || ''}`;
}

async function walkFolder(folderPath, depth = 0, files = []) {
  if (depth > 8) return files;
  let entries;
  try {
    entries = await fs.readdir(folderPath, { withFileTypes: true });
  } catch {
    return files;
  }
  for (const entry of entries) {
    if (entry.name.startsWith('$') || entry.name.startsWith('.')) continue;
    const fullPath = path.join(folderPath, entry.name);
    if (entry.isDirectory()) {
      await walkFolder(fullPath, depth + 1, files);
    } else if (entry.isFile() && VIDEO_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

async function scanFolders(folderPaths) {
  const library = await getLibrary();
  const oldByKey = new Map();
  for (const movie of library.movies || []) {
    oldByKey.set(stableMovieKey(movie.title, movie.year), movie);
  }

  const scannedPaths = new Set();
  for (const folder of folderPaths) {
    const files = await walkFolder(folder);
    for (const filePath of files) {
      scannedPaths.add(filePath);
      const { title, year } = titleFromFilename(filePath);
      const key = stableMovieKey(title, year);
      let movie = oldByKey.get(key);
      if (!movie) {
        movie = {
          id: `local-${Buffer.from(key).toString('base64url').slice(0, 24)}`,
          title,
          year,
          localPaths: [],
          watched: false,
          watchlist: false,
          favorite: false,
          rating: null,
          diary: [],
          review: '',
          tags: [],
          letterboxdUri: '',
          tmdbId: null,
          overview: '',
          posterPath: '',
          backdropPath: '',
          genres: [],
          director: '',
          runtime: null,
          originalTitle: '',
          source: 'local',
          addedAt: new Date().toISOString()
        };
        oldByKey.set(key, movie);
      }
      if (!movie.localPaths) movie.localPaths = movie.localPath ? [movie.localPath] : [];
      if (!movie.localPaths.includes(filePath)) movie.localPaths.push(filePath);
      movie.localPaths.sort((a, b) => a.localeCompare(b));
    }
  }

  const movies = Array.from(oldByKey.values());
  for (const movie of movies) {
    movie.localPaths = (movie.localPaths || []).filter((p) => !folderPaths.some((folder) => p.startsWith(folder)) || scannedPaths.has(p));
    movie.localPath = movie.localPaths[0] || '';
  }
  const next = { ...library, folders: [...new Set(folderPaths)], movies };
  await writeJson(libraryFile(), next);
  return next;
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field.replace(/\r$/, ''));
      if (row.some((value) => value.trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }
  if (field.length || row.length) {
    row.push(field.replace(/\r$/, ''));
    if (row.some((value) => value.trim() !== '')) rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows.shift().map((header) => header.trim().replace(/^\uFEFF/, ''));
  return rows.map((values) => {
    const record = {};
    headers.forEach((header, index) => { record[header] = values[index] ?? ''; });
    return record;
  });
}

function field(record, ...names) {
  const entries = Object.entries(record || {});
  for (const wanted of names) {
    const found = entries.find(([key]) => key.toLowerCase().trim() === wanted.toLowerCase());
    if (found && String(found[1]).trim() !== '') return String(found[1]).trim();
  }
  return '';
}

function ratingValue(value) {
  const parsed = Number(String(value).replace(',', '.'));
  return Number.isFinite(parsed) && parsed >= 0.5 && parsed <= 5 ? parsed : null;
}

function parseYear(value) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1880 && parsed <= 2100 ? parsed : null;
}

function getLetterboxdSlug(uri) {
  const match = String(uri || '').match(/letterboxd\.com\/film\/([^/?#]+)/i);
  return match ? match[1] : '';
}

async function importLetterboxd(filePaths) {
  const library = await getLibrary();
  const movies = library.movies || [];
  const bySlug = new Map();
  const byTitleYear = new Map();
  for (const movie of movies) {
    const slug = getLetterboxdSlug(movie.letterboxdUri);
    if (slug) bySlug.set(slug, movie);
    byTitleYear.set(stableMovieKey(movie.title, movie.year), movie);
  }

  let rowsImported = 0;
  for (const filePath of filePaths) {
    const filename = path.basename(filePath).toLowerCase();
    const records = parseCsv(await fs.readFile(filePath, 'utf8'));
    for (const record of records) {
      const title = field(record, 'Name', 'Film', 'Title', 'Movie Title');
      if (!title) continue;
      const year = parseYear(field(record, 'Year', 'Release Year'));
      const uri = field(record, 'Letterboxd URI', 'URI', 'URL');
      const slug = getLetterboxdSlug(uri);
      const key = stableMovieKey(title, year);
      let movie = (slug && bySlug.get(slug)) || byTitleYear.get(key);
      if (!movie) {
        movie = {
          id: `lb-${slug || Buffer.from(key).toString('base64url').slice(0, 24)}`,
          title,
          year,
          localPaths: [],
          localPath: '',
          watched: false,
          watchlist: false,
          favorite: false,
          rating: null,
          diary: [],
          review: '',
          tags: [],
          letterboxdUri: uri,
          tmdbId: null,
          overview: '',
          posterPath: '',
          backdropPath: '',
          genres: [],
          director: '',
          runtime: null,
          originalTitle: '',
          source: 'letterboxd',
          addedAt: new Date().toISOString()
        };
        movies.push(movie);
        byTitleYear.set(key, movie);
      }
      if (slug) bySlug.set(slug, movie);
      if (uri) movie.letterboxdUri = uri;

      const base = filename.replace(/\.csv$/i, '');
      const date = field(record, 'Watched Date', 'Date');
      const rating = ratingValue(field(record, 'Rating'));
      const review = field(record, 'Review', 'Review Text');
      const tags = field(record, 'Tags').split(',').map((tag) => tag.trim()).filter(Boolean);

      if (base === 'watched') movie.watched = true;
      else if (base === 'watchlist') movie.watchlist = true;
      else if (base === 'ratings') {
        if (rating !== null) movie.rating = rating;
        movie.watched = true;
      } else if (base === 'diary') {
        movie.watched = true;
        if (rating !== null) movie.rating = rating;
        if (review) movie.review = review;
        if (date) {
          const entry = { date, rating, rewatch: /^(yes|true|1)$/i.test(field(record, 'Rewatch')), review, tags };
          const existing = (movie.diary || []).findIndex((item) => item.date === date);
          movie.diary ||= [];
          if (existing >= 0) movie.diary[existing] = entry;
          else movie.diary.push(entry);
        }
      } else if (base === 'reviews') {
        if (review) movie.review = review;
      }
      if (tags.length) movie.tags = [...new Set([...(movie.tags || []), ...tags])];
      rowsImported += 1;
    }
  }
  for (const movie of movies) {
    movie.localPaths ||= movie.localPath ? [movie.localPath] : [];
    movie.diary ||= [];
    movie.tags ||= [];
  }
  const next = { ...library, movies, importedAt: new Date().toISOString() };
  await writeJson(libraryFile(), next);
  return { library: next, rowsImported };
}

async function launchVlc(filePath) {
  if (!filePath) return { ok: false, message: 'Esta película no tiene un archivo local asociado.' };
  try {
    await fs.access(filePath);
  } catch {
    return { ok: false, message: 'No se encuentra el archivo. Volvé a escanear la carpeta donde está guardado.' };
  }
  const settings = await getSettings();
  const possiblePaths = [
    settings.vlcPath,
    'C:\\Program Files\\VideoLAN\\VLC\\vlc.exe',
    'C:\\Program Files (x86)\\VideoLAN\\VLC\\vlc.exe'
  ].filter(Boolean);
  let vlcPath = '';
  for (const candidate of possiblePaths) {
    try { await fs.access(candidate); vlcPath = candidate; break; } catch { /* probar siguiente */ }
  }
  if (!vlcPath) {
    return { ok: false, message: 'No encuentro VLC. En Ajustes, seleccioná el archivo vlc.exe.' };
  }
  try {
    const child = spawn(vlcPath, [filePath], { detached: true, stdio: 'ignore', windowsHide: true });
    child.on('error', () => {});
    child.unref();
    return { ok: true };
  } catch (error) {
    return { ok: false, message: `No pude abrir VLC: ${error.message}` };
  }
}

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
let lastTmdbRequestAt = 0;

async function tmdbRequest(endpoint, token) {
  const wait = Math.max(0, 350 - (Date.now() - lastTmdbRequestAt));
  if (wait) await delay(wait);
  lastTmdbRequestAt = Date.now();
  let response = await fetch(`https://api.themoviedb.org/3${endpoint}`, {
    headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
  });
  if (response.status === 429) {
    const retryAfter = Number(response.headers.get('retry-after'));
    await delay(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1800);
    lastTmdbRequestAt = Date.now();
    response = await fetch(`https://api.themoviedb.org/3${endpoint}`, {
      headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
    });
  }
  if (!response.ok) {
    const message = response.status === 401 ? 'El token de TMDB no es válido.' : `TMDB respondió con el error ${response.status}.`;
    throw new Error(message);
  }
  return response.json();
}

function titleSimilarity(a, b) {
  const left = normalizeTitle(a);
  const right = normalizeTitle(b);
  if (!left || !right) return 0;
  if (left === right) return 1;
  const leftTokens = new Set(left.split(' '));
  const rightTokens = new Set(right.split(' '));
  const common = [...leftTokens].filter((token) => rightTokens.has(token)).length;
  const dice = (2 * common) / (leftTokens.size + rightTokens.size);
  const contains = left.includes(right) || right.includes(left);
  const lengthRatio = Math.min(left.length, right.length) / Math.max(left.length, right.length);
  return Math.max(dice, contains && lengthRatio >= 0.82 ? 0.9 : 0);
}

function selectAutomaticTmdbMatch(movie, results) {
  const target = movie.title || movie.displayTitle || '';
  const targetYear = parseYear(movie.year);
  const candidates = (results || []).map((result) => {
    const year = parseYear(String(result.release_date || '').slice(0, 4));
    const similarity = Math.max(
      titleSimilarity(target, result.title),
      titleSimilarity(target, result.original_title)
    );
    return { result, year, similarity, exact: similarity === 1 };
  }).filter((candidate) => candidate.similarity >= 0.88);

  if (targetYear) {
    const sameYear = candidates.filter((candidate) => candidate.year === targetYear);
    sameYear.sort((a, b) => b.similarity - a.similarity || (b.result.popularity || 0) - (a.result.popularity || 0));
    if (sameYear.length && sameYear[0].similarity >= 0.88) return sameYear[0].result;
    // Si la API no devuelve el año, solo aceptamos una coincidencia exacta y única.
    const yearlessExact = candidates.filter((candidate) => !candidate.year && candidate.exact);
    if (yearlessExact.length === 1) return yearlessExact[0].result;
    return null;
  }

  // Sin año, evitar elegir arbitrariamente entre remakes con el mismo título.
  const exact = candidates.filter((candidate) => candidate.exact);
  if (exact.length === 1) return exact[0].result;
  return null;
}

async function tmdbSearchCandidates(title, year, token, language = 'es-AR') {
  const params = new URLSearchParams({ query: title, include_adult: 'false', language });
  if (year) params.set('year', String(year));
  const data = await tmdbRequest(`/search/movie?${params.toString()}`, token);
  return data.results || [];
}

async function getTmdbMovieDetails(movieId, token, language = 'es-AR') {
  let data = await tmdbRequest(`/movie/${encodeURIComponent(movieId)}?append_to_response=credits&language=${encodeURIComponent(language)}`, token);
  if (!data.overview) {
    const fallbackLanguage = language === 'en-US' ? 'es-AR' : 'en-US';
    try {
      const fallback = await tmdbRequest(`/movie/${encodeURIComponent(movieId)}?language=${fallbackLanguage}`, token);
      data = { ...data, overview: fallback.overview || data.overview };
    } catch { /* conservar la ficha principal aunque no esté disponible el idioma alternativo */ }
  }
  const director = (data.credits?.crew || []).find((person) => person.job === 'Director')?.name || '';
  return {
    tmdbId: data.id,
    title: data.title,
    originalTitle: data.original_title,
    year: data.release_date ? Number(data.release_date.slice(0, 4)) : null,
    overview: data.overview || '',
    posterPath: data.poster_path || '',
    backdropPath: data.backdrop_path || '',
    genres: (data.genres || []).map((genre) => genre.name),
    director,
    runtime: data.runtime || null,
    releaseDate: data.release_date || ''
  };
}

function mergeTmdbDetails(movie, details) {
  return {
    ...movie,
    tmdbId: movie.tmdbId || details.tmdbId,
    displayTitle: movie.displayTitle || details.title,
    originalTitle: movie.originalTitle || details.originalTitle,
    year: movie.year || details.year,
    overview: movie.overview || details.overview,
    posterPath: movie.posterPath || details.posterPath,
    backdropPath: movie.backdropPath || details.backdropPath,
    genres: movie.genres?.length ? movie.genres : details.genres,
    director: movie.director || details.director,
    runtime: movie.runtime || details.runtime
  };
}

let tmdbEnrichmentTask = null;

async function performTmdbEnrichment({ retryUnresolved = false } = {}) {
  const settings = await getSettings();
  if (!settings.tmdbToken) throw new Error('Primero agregá tu token de lectura de TMDB en Ajustes.');
  const library = await getLibrary();
  const movies = library.movies || [];
  const needsMetadata = movies.filter((movie) => {
    // Una ficha ya vinculada no debe volver a consultarse en cada apertura.
    const hasCoreMetadata = Boolean(movie.tmdbId && movie.overview && movie.posterPath);
    if (hasCoreMetadata) return false;
    const previousAttempt = ['matched', 'unresolved', 'error'].includes(movie.tmdbLookupStatus);
    return retryUnresolved || !previousAttempt;
  });
  const stats = { total: needsMetadata.length, matched: 0, unresolved: 0, errors: 0 };
  const sendProgress = (index, movie, status) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('tmdb:enrichment-progress', {
        index, total: stats.total, matched: stats.matched, unresolved: stats.unresolved,
        errors: stats.errors, title: movie ? (movie.displayTitle || movie.title || 'Película') : '', status
      });
    }
  };

  if (!needsMetadata.length) return { library, ...stats };

  for (let index = 0; index < needsMetadata.length; index += 1) {
    const movie = needsMetadata[index];
    try {
      let details = null;
      if (movie.tmdbId) {
        details = await getTmdbMovieDetails(movie.tmdbId, settings.tmdbToken, tmdbLanguage(settings));
      } else {
        const queryTitle = movie.title || movie.displayTitle || '';
        let results = await tmdbSearchCandidates(queryTitle, movie.year, settings.tmdbToken, tmdbLanguage(settings));
        let match = selectAutomaticTmdbMatch(movie, results);
        if (!match) {
          results = await tmdbSearchCandidates(queryTitle, movie.year, settings.tmdbToken, alternateTmdbLanguage(settings));
          match = selectAutomaticTmdbMatch(movie, results);
        }
        if (match) details = await getTmdbMovieDetails(match.id, settings.tmdbToken, tmdbLanguage(settings));
      }

      movie.tmdbLookupAttemptedAt = new Date().toISOString();
      if (details) {
        const updated = {
          ...mergeTmdbDetails(movie, details),
          tmdbLookupStatus: 'matched',
          tmdbLookupAttemptedAt: movie.tmdbLookupAttemptedAt
        };
        const movieIndex = library.movies.findIndex((item) => item.id === movie.id);
        if (movieIndex >= 0) library.movies[movieIndex] = updated;
        stats.matched += 1;
        await writeJson(libraryFile(), library);
        sendProgress(index + 1, updated, 'matched');
      } else {
        movie.tmdbLookupStatus = 'unresolved';
        stats.unresolved += 1;
        await writeJson(libraryFile(), library);
        sendProgress(index + 1, movie, 'unresolved');
      }
    } catch (error) {
      if ((error.message || '').includes('token no es válido')) throw error;
      movie.tmdbLookupStatus = 'error';
      movie.tmdbLookupAttemptedAt = new Date().toISOString();
      stats.errors += 1;
      await writeJson(libraryFile(), library);
      sendProgress(index + 1, movie, 'error');
    }
  }

  await writeJson(libraryFile(), library);
  return { library, ...stats };
}

function enrichLibraryWithTmdb(options = {}) {
  if (tmdbEnrichmentTask) return tmdbEnrichmentTask;
  tmdbEnrichmentTask = performTmdbEnrichment(options).finally(() => {
    tmdbEnrichmentTask = null;
  });
  return tmdbEnrichmentTask;
}

function sendUpdateStatus(status, details = {}) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('updates:status', { status, ...details });
  }
}

function initializeAutoUpdater() {
  // The unpackaged developer version (npm start / iniciar.bat) cannot self-install updates.
  // Automatic updates are enabled in the installed NSIS build distributed through GitHub Releases.
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.allowDowngrade = false;

  autoUpdater.on('checking-for-update', () => sendUpdateStatus('checking'));
  autoUpdater.on('update-available', (info) => sendUpdateStatus('available', { version: info.version }));
  autoUpdater.on('update-not-available', (info) => sendUpdateStatus('not-available', { version: info.version }));
  autoUpdater.on('download-progress', (progress) => sendUpdateStatus('downloading', {
    percent: Math.max(0, Math.min(100, Math.round(progress.percent || 0)))
  }));
  autoUpdater.on('error', (error) => {
    console.error('Error al buscar/descargar actualizaciones:', error);
    sendUpdateStatus('error', { message: error.message || 'No se pudo comprobar la actualización.' });
  });
  autoUpdater.on('update-downloaded', async (info) => {
    sendUpdateStatus('downloaded', { version: info.version });
    const messageOptions = {
      type: 'info',
      buttons: ['Reiniciar e instalar', 'Más tarde'],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
      title: 'Actualización lista',
      message: `Cinematequita ${info.version} está lista para instalar.`,
      detail: 'Podés reiniciar ahora o seguir usando la versión actual. La actualización se instalará cuando cierres la aplicación.'
    };
    const result = mainWindow && !mainWindow.isDestroyed()
      ? await dialog.showMessageBox(mainWindow, messageOptions)
      : await dialog.showMessageBox(messageOptions);
    if (result.response === 0) autoUpdater.quitAndInstall(false, true);
  });

  // Check a few seconds after the window opens so startup remains responsive.
  setTimeout(() => {
    autoUpdater.checkForUpdates().catch((error) => {
      console.error('No se pudo comprobar si hay actualizaciones:', error);
      sendUpdateStatus('error', { message: error.message || 'No se pudo comprobar la actualización.' });
    });
  }, 5000);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1050,
    minHeight: 700,
    backgroundColor: '#101113',
    title: 'Cinematequita Fernando Martín Peña',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  initializeAutoUpdater();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

ipcMain.handle('app:get-version', () => app.getVersion());
ipcMain.handle('updates:check', async () => {
  if (!app.isPackaged) {
    return { ok: false, message: 'La actualización automática funciona en la versión instalada de Cinematequita, no en la versión de desarrollo.' };
  }
  try {
    await autoUpdater.checkForUpdates();
    return { ok: true };
  } catch (error) {
    return { ok: false, message: error.message || 'No se pudo comprobar si hay actualizaciones.' };
  }
});

ipcMain.handle('library:get', getLibrary);
ipcMain.handle('library:add-folder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, { properties: ['openDirectory', 'createDirectory'] });
  if (result.canceled || !result.filePaths[0]) return null;
  const library = await getLibrary();
  const folders = [...new Set([...(library.folders || []), result.filePaths[0]])];
  return scanFolders(folders);
});
ipcMain.handle('library:rescan', async () => {
  const library = await getLibrary();
  return scanFolders(library.folders || []);
});
ipcMain.handle('letterboxd:import', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'Archivos CSV', extensions: ['csv'] }]
  });
  if (result.canceled || !result.filePaths.length) return null;
  return importLetterboxd(result.filePaths);
});
ipcMain.handle('vlc:play', async (_event, filePath) => launchVlc(filePath));
ipcMain.handle('vlc:choose', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'VLC Media Player', extensions: ['exe'] }]
  });
  if (result.canceled || !result.filePaths[0]) return null;
  const settings = await getSettings();
  settings.vlcPath = result.filePaths[0];
  await writeJson(settingsFile(), settings);
  return settings;
});
ipcMain.handle('settings:get', getSettings);
ipcMain.handle('settings:save-language', async (_event, language) => {
  const settings = await getSettings();
  settings.language = language === 'en' ? 'en' : 'es';
  await writeJson(settingsFile(), settings);
  return settings;
});
ipcMain.handle('settings:save-tmdb', async (_event, token) => {
  const settings = await getSettings();
  settings.tmdbToken = String(token || '').trim();
  await writeJson(settingsFile(), settings);
  return { ok: true };
});
ipcMain.handle('tmdb:search', async (_event, { query, year }) => {
  const settings = await getSettings();
  if (!settings.tmdbToken) throw new Error('Primero agregá tu token de lectura de TMDB en Ajustes.');
  const params = new URLSearchParams({ query, include_adult: 'false', language: tmdbLanguage(settings) });
  if (year) params.set('year', String(year));
  const data = await tmdbRequest(`/search/movie?${params.toString()}`, settings.tmdbToken);
  return (data.results || []).slice(0, 8);
});
ipcMain.handle('tmdb:enrich-all', (_event, options) => enrichLibraryWithTmdb(options || {}));
ipcMain.handle('tmdb:details', async (_event, movieId) => {
  const settings = await getSettings();
  if (!settings.tmdbToken) throw new Error('Primero agregá tu token de lectura de TMDB en Ajustes.');
  return getTmdbMovieDetails(movieId, settings.tmdbToken, tmdbLanguage(settings));
});
ipcMain.handle('movie:update', async (_event, updatedMovie) => {
  const library = await getLibrary();
  const index = library.movies.findIndex((movie) => movie.id === updatedMovie.id);
  if (index < 0) throw new Error('No encontré esa película en la biblioteca.');
  library.movies[index] = { ...library.movies[index], ...updatedMovie };
  await writeJson(libraryFile(), library);
  return library;
});
ipcMain.handle('app:open-external', async (_event, url) => {
  if (typeof url === 'string' && /^https:\/\//i.test(url)) await shell.openExternal(url);
});
ipcMain.handle('app:open-folder', async (_event, folderPath) => {
  if (folderPath) await shell.showItemInFolder(folderPath);
});
ipcMain.handle('app:export-backup', async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: 'cineteca-respaldo.json',
    filters: [{ name: 'Respaldo JSON', extensions: ['json'] }]
  });
  if (result.canceled || !result.filePath) return null;
  const library = await getLibrary();
  await fs.writeFile(result.filePath, JSON.stringify(library, null, 2), 'utf8');
  return result.filePath;
});
