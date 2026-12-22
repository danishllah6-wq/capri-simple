const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('capri', {
  quit: () => ipcRenderer.send('app:quit'),
  minimize: () => ipcRenderer.send('app:minimize'),
  setAlwaysOnTop: (enabled) => ipcRenderer.send('app:toggle-always-on-top', enabled),
  onLanguageChange: (cb) => ipcRenderer.on('lang:changed', (_, lang) => cb(lang)),
  removeLanguageListener: () => ipcRenderer.removeAllListeners('lang:changed'),
});
