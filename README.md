# 國小考聽寫模擬器（GitHub Pages PWA）

部署網址：`https://fuan40-hrc.github.io/dt/`

## 包含檔案
- `index.html`：聽寫模擬器主程式（支援 `.txt` 匯入、拍照/相機 OCR、5–20 題下拉選單、語音讀出、筆劃等待時間、PWA 安裝提示與更新通知）
- `manifest.json`：PWA 設定檔（皆使用相對路徑 `./`，相容 `/dt/` 子路徑）
- `sw.js`：Service Worker（靜態資源快取；改版時請遞增 `CACHE_NAME`）
- `icons/icon-192.png`、`icons/icon-512.png`：桌面安裝圖示
