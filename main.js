const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

// "Open File Explorer" button: pop open a normal Explorer window to drag files from.
ipcMain.on("open-explorer", () => {
  try { spawn("explorer.exe", [], { detached: true, stdio: "ignore" }).unref(); } catch (e) {}
});

function createWindow() {
  const win = new BrowserWindow({
    width: 860,
    height: 900,
    minWidth: 420,
    minHeight: 600,
    title: "File Roulette",
    backgroundColor: "#16122a",
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, preload: path.join(__dirname, "preload.js") }
  });
  win.removeMenu();
  // A dropped file must never replace the game page.
  win.webContents.on("will-navigate", (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.loadFile(path.join(__dirname, "file-roulette.html"));
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
