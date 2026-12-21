# 國小考聽寫模擬器（GitHub Pages PWA v3）

部署網址：`https://fuan40-hrc.github.io/dt/`

## 本版修復
- 修復 `index.html` 內 Regex 字元類被轉義損毀（`一-鿿` 變成 `一-鿿`、`
` 變成原始換行導致 JS SyntaxError）的問題。
- 保留 `/dt/` 子路徑的 `manifest.json`、`sw.js`、`icons/` 與完整聽寫／OCR／PWA 功能。
