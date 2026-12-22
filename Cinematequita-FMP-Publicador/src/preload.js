const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('cineteca', {
  getLibrary: () => ipcRenderer.invoke('library:get'),
  getAppVersion: () => ipcRenderer.invoke('app:get-version'),
  checkForUpdates: () => ipcRenderer.invoke('updates:check'),
  onUpdateStatus: (callback) => ipcRenderer.on('updates:status', (_event, data) => callback(data)),
  addFolder: () => ipcRenderer.invoke('library:add-folder'),
  rescan: () => ipcRenderer.invoke('library:rescan'),
  importLetterboxd: () => ipcRenderer.invoke('letterboxd:import'),
  play: (filePath) => ipcRenderer.invoke('vlc:play', filePath),
  chooseVlc: () => ipcRenderer.invoke('vlc:choose'),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveTmdbToken: (token) => ipcRenderer.invoke('settings:save-tmdb', token),
  saveLanguage: (language) => ipcRenderer.invoke('settings:save-language', language),
  searchTmdb: (query, year) => ipcRenderer.invoke('tmdb:search', { query, year }),
  getTmdbDetails: (movieId) => ipcRenderer.invoke('tmdb:details', movieId),
  enrichAllTmdb: (options) => ipcRenderer.invoke('tmdb:enrich-all', options || {}),
  onTmdbProgress: (callback) => ipcRenderer.on('tmdb:enrichment-progress', (_event, data) => callback(data)),
  updateMovie: (movie) => ipcRenderer.invoke('movie:update', movie),
  openExternal: (url) => ipcRenderer.invoke('app:open-external', url),
  openFolder: (folderPath) => ipcRenderer.invoke('app:open-folder', folderPath),
  exportBackup: () => ipcRenderer.invoke('app:export-backup')
});
