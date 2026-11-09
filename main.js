const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Maintain window state
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: 'Calculator Centru de Masă (CDM 2D)',
    icon: path.join(__dirname, 'icon.png'), // Add an icon.png file in the directory if desired
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  // Load the single HTML file
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Remove standard menu bar for a clean native app look
  Menu.setApplicationMenu(null);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App Ready Event
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});