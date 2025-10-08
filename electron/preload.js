import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  ping: () => ipcRenderer.send("ping-test"),
  loadURL: (url) => ipcRenderer.send("load-url", url)
});