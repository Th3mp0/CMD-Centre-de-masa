const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 1366,
    height: 850,
    minWidth: 1024,
    minHeight: 700,
    title: 'Calculator Centru de Masă (2D & 3D)',
    show: false, // afișăm după prima randare, fără flash alb
    backgroundColor: '#0c1322', // fundalul temei Dark (implicită)
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });
  mainWindow = win;

  win.setMenuBarVisibility(false);
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => { mainWindow = null; });

  // Un fișier tras peste fereastră sau un link ar înlocui aplicația: blocăm orice navigare din pagină
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  // Linkurile externe (http/https) se deschid în browserul sistemului, nu în ferestre Electron noi
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  const html2d3d = path.join(__dirname, 'calculator_centru_de_mas_2d_3d.html');
  const htmlIndex = path.join(__dirname, 'index.html');

  if (fs.existsSync(html2d3d)) {
    win.loadFile(html2d3d);
  } else {
    win.loadFile(htmlIndex);
  }
}

// O singură instanță: a doua pornire aduce în față fereastra existentă
// (două instanțe ar scrie simultan în același localStorage)
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
