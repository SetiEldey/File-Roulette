const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("roulette", {
  openExplorer: () => ipcRenderer.send("open-explorer")
});
