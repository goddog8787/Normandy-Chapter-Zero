# Normandy — Chapter Zero

TRIPOTHON S1.5 GAME JAM: Chapter Zero 參賽作品。
諾曼第搶灘，Omaha Beach, 1944 年 6 月 6 日。3–15 分鐘的開場體驗，Action & Adventure 賽道。

> 靈感來自 D-Day 歷史與搶灘題材，原創故事與角色，不直接複製任何電影的音樂、對白與特定角色。

## 一句話玩法

登陸艇衝灘 → 穿越沙灘火網 → 炸開鐵絲網 → 清掉碉堡機槍巢，活著到海堤。
全程 6–8 分鐘，3 個明確目標，破關即結束，留一個下一章的鉤子。

## 關卡流程（6–8 分鐘）

1. **登陸艇（約 60 秒）**：船上開場，海浪、機槍聲，船門一開就衝，選落點。
2. **沙灘（約 3 分鐘）**：鐵刺網、MG 壓制、找掩體、跟小隊推進。壓制值滿了會被壓得抬不起頭，要用煙霧 / 匍匐 / 繞側。
3. **海堤與碉堡（約 2–3 分鐘）**：炸開鐵絲網，攻進碉堡，清掉機槍巢，結尾字幕預告 Chapter One。

核心機制三選一做深：壓制系統、體力衝刺、小隊指令（跟隨 / 原地待命）。

## 操作

- 電腦：WASD 移動，滑鼠瞄準，左鍵開火，Shift 衝刺，C 匍匐，Q/E 小隊指令，空白鍵跳 / 翻越。
- 手機：左側虛擬搖桿移動，右側拖曳瞄準，開火 / 匍匐 / 衝刺按鈕。直式顯示操作提示，橫式全螢幕遊玩。

## 技術（2026-12-10 決定：升到 UE 5.9 Preview 2 試網頁版）

- 引擎：Unreal Engine 5.9 Preview 2，Wasm + WebGPU 網頁版（實驗性）。Preview 2 已支援藍圖專案打包網頁，不用再加 C++，改成 wasm64、記憶體可超過 2 GB。
- 還要裝 Emscripten 6.0.10，版本要一模一樣，設 `WASM_EMSDK_ROOT`，見 `Docs/BUILD_WEB_UE59.md`。
- 網頁版用手機渲染器：無 Nanite、無 Lumen、無光追，Chrome / Edge 133 以上最穩，Safari 要 macOS 26 / iOS 26。手機預設無觸控，要自己加。
- 最大難關是大小：一個範本 Shipping 版解開約 225 MB，比賽要交 ZIP < 100 MB，一定要壓小。先包最小場景測大小。
- 高畫質桌機版另外包 Windows，用來拍預告片；網頁交件版是 Wasm 版，目標是跑得動、< 100 MB。
- 德軍士兵已確認是 Tripo 生成的模型（mesh 名 `tripo_358204c8_…`），可作 Tripo 使用證明，見 `Assets/Tripo/README.md` 與 `Docs/SUBMISSION_CHECKLIST.md`。
- 士兵檔案實測：靜態 mesh，無骨架、無動畫，56,100 三角形、168,300 頂點，高約 1 m（Tripo 正規化尺寸，進 UE 要放大到約 1.8 m），貼圖原檔 8192x8192 已壓成 1024（253 KB）供網頁用。

## 專案結構

```
NormandyChapterZero.uproject   UE 5.9 Preview 2 C++ / 藍圖專案
Config/                        引擎、遊戲、輸入設定（含網頁版設定）
Source/NormandyChapterZero/    C++：GameMode、玩家角色、壓制與目標系統
Content/Maps/                  OmahaBeach 關卡（在編輯器裡建，見說明）
Content/Blueprints/            藍圖設計說明
Assets/UserModels/             使用者提供的 3D 檔案放這裡（FBX / GLB / OBJ）
Assets/Tripo/                  Tripo 生成的資產 + 使用證明截圖
Docs/                          企劃、打包教學、交件清單
Web/                           響應式網頁殼：桌機 / 手機排版、觸控控制、載入畫面
```

## 在本機打開

1. 用 Epic Games Launcher 取得 UE 5.9 Preview 2。
   網頁打包做法見 `Docs/BUILD_WEB_UE59.md`，先裝 Emscripten 6.0.10，設 `WASM_EMSDK_ROOT`。
2. 用 UE 5.9 Preview 2 開 `NormandyChapterZero.uproject`，等 Shader 編譯完。
3. 開 `Content/Maps/OmahaBeach`，按 Play。
4. 使用者模型：把 FBX / GLB 放到 `Assets/UserModels/`，在編輯器 Import 到 `Content/Assets/`。

## 交件

- 提交期：2027-01-01 至 2027-01-31 23:59 UTC+8
- 首選：網頁遊戲連結 + ZIP < 100 MB，另附 3–5 分鐘實機影片、150 字內概念、開發日誌、30–90 秒 Beyond Chapter Zero 預告片。
- 詳細清單見 `Docs/SUBMISSION_CHECKLIST.md`。
- 規則頁：https://studio.tripo3d.ai/event/gamejam-2027?tab=rules

## 時間表（配合學測）

- 12 月：模型 + Tripo 資產定案、核心玩法跑通
- 2027-01-20 前：能完整破關
- 2027-01-22 至 01-24：學測，停工
- 2027-01-25 至 01-31：只修 bug、錄影片、交件

## 授權

原創作品，IP 歸創作者所有。第三方資產需授權或原創，並在開發日誌揭露 AI 使用情況。
