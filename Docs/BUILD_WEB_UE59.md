# UE 5.9 Preview 2 網頁打包教學（2026-12-10 更新）

使用者決定：升到 UE 5.9 Preview 試網頁版。先講結論再講步驟。

## 先講實話：Preview 2 變好了，但還是實驗版

- UE 5.9 Preview 1（2026-11-09）才把網頁版加回來，Wasm + WebGPU，手機渲染器。
- Preview 2（2026-11-19）最大的改進：**藍圖專案不用再加 C++ 也能打包網頁**，改成 wasm64、記憶體堆積可超過 2 GB、支援 PWA 安裝。
- 還要裝 Emscripten **6.0.10，版本要一模一樣**。
- Preview 1 要 source build + C++ 專案；Preview 2 在 Windows / Mac 的 Launcher 版已恢復 Wasm 匯出，Windows 上可以直接用 Launcher 版試。
- 限制還在：實驗版、不建議直接拿去生產、手機瀏覽器可能不穩、檔案很大（一個 Third Person 範本 Shipping 版解開約 225 MB，首載實測 74–353 MB）。比賽要交 ZIP < 100 MB，這是最大的難關，一定要壓小。
- 網頁版用手機渲染器：無 Nanite、無 Lumen、無光追。想要最真光影，要另外包 Windows 桌機版來拍預告片。

## 準備（在你自己的 Windows 電腦上做，我這台編不了 UE）

### 1. 先備份

Preview 不穩定，**不要直接轉你原本的專案**，先複製一份再開。這個專案目前就是 5.9 的複本，5.8 的東西另外留著。

### 2. 裝 UE 5.9 Preview 2

Epic Games Launcher → Unreal Engine → Library → 加上版本 → 選 5.9 Preview 2（5.9.0-preview-2）。
裝好後用它開 `NormandyChapterZero.uproject`。

### 3. 裝 Emscripten 6.0.10

```bat
git clone https://github.com/emscripten-core/emsdk.git C:\emsdk-6.0.10
cd C:\emsdk-6.0.10
emsdk.bat install 6.0.10
emsdk.bat activate 6.0.10
```

再設環境變數（系統變數，新增）：
```
WASM_EMSDK_ROOT=C:\emsdk-6.0.10
```
設好重開編輯器。檢查：編輯器上方 Platforms → SDK Management → Wasm，Allowed SDK Version 應顯示 6.0.10，Installed 也要是 6.0.10。

也可以對照引擎裡的檔案：
`C:\Program Files\Epic Games\UE_5.9\Engine\Platforms\Wasm\Config\Wasm_SDK.json`

### 4. 專案設定

- Project Settings → Platforms → Wasm：確認 Target 為 Wasm，Renderer 為 Mobile。
- Project Settings → Packaging → Build Configuration：**Shipping**（不要用 Development，會把原始路徑包進去，檔案也更大）。
- 關掉用不到的 Plugin，貼圖壓到 1024 以下，音效轉 Ogg。
- 烘焙光影（Build Lighting），不要用即時 Lumen。
- 場景只做一個灘頭區塊，不要做整片諾曼第。

## 打包

1. Platforms → Wasm → Package Project，選一個輸出資料夾，例如專案裡的 `Build/`。
2. 打包完輸出在 `Build/Wasm/`，裡面有 `index.html`、wasm-*.js、`.js` / `.wasm`、`.pak` / `.utoc` / `.ucas`，還有 `.br` 壓縮檔。**整包一起部署，不要只換其中一個檔案**，清單裡有每個檔案的大小和 hash。
3. 本機測試不要直接雙擊 `index.html`，會打不開。用打包附的 `Play_.bat` 或小 Python 伺服器測。
4. 命令列打包（備用）：
```bat
Engine\Build\BatchFiles\RunUAT.bat BuildCookRun -project=<路徑>\NormandyChapterZero.uproject -platform=Wasm -clientconfig=Shipping -build -cook -stage -pak -iostore -package -archive -archivedirectory=<路徑>\build -unattended -utf8output
```

## 架站

- 一定要 HTTPS。
- 要開 Cross-Origin Isolation（COOP / COEP header），不然 Wasm 跑不起來。itch.io、Wavedash、OpenGame 這類站會幫你開；GitHub Pages 要自己想辦法，建議先用 itch.io 測。
- 要支援 byte-range request。
- 瀏覽器：Chrome / Edge 133 以上最穩，Firefox 141 以上 Windows 可，Safari 要 macOS 26 / iOS 26 才有 WebGPU。手機預設無觸控，要自己加虛擬搖桿（本專案 `Web/` 的殼有參考做法）。
- 檔案大小：itch.io 限制瀏覽器遊戲總共 500 MB、單檔 200 MB；比賽更嚴，ZIP < 100 MB。先測一個空場景看大小，再慢慢加模型。

## 壓到 100 MB 以下的檢查清單

- [ ] 士兵貼圖用 1024 版（253 KB），不要用 8192 原圖（9.4 MB）
- [ ] 士兵 GLB / FBX 只留一份，不要同時放 FBX + GLB + 2048 + 1024 全套進包裡
- [ ] 場景只留一個灘頭區塊，刪掉沒用到的模型和貼圖
- [ ] 關掉沒用到的 Plugin
- [ ] Shipping 版，不要 Development 版
- [ ] 先包一個最小場景測大小，再加東西

## 高畫質版 vs 網頁版

- 高畫質桌機版：Windows 打包，開 Lumen / Nanite，用來拍預告片與 3–5 分鐘實機影片。
- 網頁交件版：Wasm 打包，手機渲染器、烘焙光影，目標是跑得動、< 100 MB。
- 兩個是分開的 cook，不要混在一起。

## 如果包不出來

- 先包一個空白 Third Person 範本測，確認 Emscripten 和 Wasm 目標都通，再回來包這個專案。
- 看 `Engine/Platforms/Wasm/Docs/GettingStarted.md`，那是官方最新說明。
- 還是卡住，把編輯器顯示的錯誤訊息整段貼給我，我再幫你對。
