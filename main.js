const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('node:path');

let win = null;

function createWindow() {
  const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize;

  // Small companion window: floats on desktop, always on top, transparent bg.
  win = new BrowserWindow({
    width: 340,
    height: 420,
    x: sw - 360,
    y: sh - 460,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: false,
    focusable: true,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  // DevTools only in dev
  if (process.argv.includes('--dev')) {
    win.webContents.openDevTools();
  }

  win.on('closed', () => {
    win = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC: language + app commands from renderer
ipcMain.on('app:quit', () => app.quit());
ipcMain.on('app:minimize', () => { if (win) win.minimize(); });
ipcMain.on('app:toggle-always-on-top', (e, enabled) => { if (win) win.setAlwaysOnTop(enabled); });
