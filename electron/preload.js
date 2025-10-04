// electron/preload.js
import { contextBridge } from "electron";
contextBridge.exposeInMainWorld("electronAPI", {
  // You can expose custom APIs here later
});
