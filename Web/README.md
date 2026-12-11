# Web — 可玩網頁版

`index.html` 現在就是可玩原型（8.4 MB，Three.js，含 Minecraft 光影風格 Shader、開場劇情、三個目標），直接在瀏覽器開就能玩，手機和電腦都適配；GitHub Pages 部署 `Web/` 後就是遊戲連結。
`index-shell.html` 是原本的響應式網頁殼，留作備用。
`app.js` / `styles.css` 是舊殼的檔案。
士兵模型與貼圖在 `../Assets/UserModels/`（FBX / GLB / 1024 / 2048 貼圖），原型匯出檔已內嵌一份。

GitHub Pages 部署見 `.github/workflows/deploy-web-shell.yml`，推到 main 就會部署 `Web/`。
