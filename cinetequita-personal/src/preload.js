const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('cineteca', {
  getLibrary: () => ipcRenderer.invoke('library:get'),
  addFolder: () => ipcRenderer.invoke('library:add-folder'),
  rescan: () => ipcRenderer.invoke('library:rescan'),
  importLetterboxd: () => ipcRenderer.invoke('letterboxd:import'),
  play: (filePath) => ipcRenderer.invoke('vlc:play', filePath),
  chooseVlc: () => ipcRenderer.invoke('vlc:choose'),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveTmdbToken: (token) => ipcRenderer.invoke('settings:save-tmdb', token),
  searchTmdb: (query, year) => ipcRenderer.invoke('tmdb:search', { query, year }),
  getTmdbDetails: (movieId) => ipcRenderer.invoke('tmdb:details', movieId),
  enrichAllTmdb: () => ipcRenderer.invoke('tmdb:enrich-all'),
  onTmdbProgress: (callback) => ipcRenderer.on('tmdb:enrichment-progress', (_event, data) => callback(data)),
  updateMovie: (movie) => ipcRenderer.invoke('movie:update', movie),
  openExternal: (url) => ipcRenderer.invoke('app:open-external', url),
  openFolder: (folderPath) => ipcRenderer.invoke('app:open-folder', folderPath),
  exportBackup: () => ipcRenderer.invoke('app:export-backup')
});
