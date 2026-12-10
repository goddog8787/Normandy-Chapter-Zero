# 德軍士兵模型實測（2026-12-10）

來源：使用者上傳 `german_soldier_3d_model_0_iitu.zip`（12 MB）

## 檔案

- `Assets/UserModels/german_soldier_3d_model.fbx` — 1.9 MB，二進位 FBX
- `Assets/UserModels/german_soldier_3d_model.fbm/german_soldier_3d_model_basecolor.jpg` — 9.4 MB，8192x8192
- `Assets/UserModels/german_soldier_3d_model.glb` — 5.2 MB，轉檔自 FBX（幾何 only，貼圖另外載）
- `Assets/UserModels/german_soldier_3d_model_basecolor_2048.jpg` — 702 KB
- `Assets/UserModels/german_soldier_3d_model_basecolor_1024.jpg` — 253 KB，網頁版用這張
- 參考圖：`Assets/References/omaha_beach_bunkers.png`、`omaha_beach_coast.jpg`

## 實測結果（Three.js FBXLoader 解析）

- Mesh 名：`tripo_358204c8_9a60_4bc2_b81a_608c07604984` — **這是 Tripo 生成的模型**，可作比賽的 Tripo 使用證明。
- 只有 1 個 Mesh，沒有骨架、沒有動畫，是靜態模型。
- 頂點 168,300，三角形約 56,100。一個士兵 56k 三角形，桌機 OK，手機要小心，網頁版同場不要放太多隻。
- 有 UV、法線，包圍盒 0.5 m 寬 x 1.0 m 高 x 0.46 m 深，Y=0 在腳底。Tripo 模型是正規化到 1 m 高，進 UE 要放大到約 1.8 m。
- 材質：MeshPhongMaterial，有 basecolor 貼圖。

## 怎麼用

- UE 5.9 Preview 2：直接 Import FBX，貼圖在 `.fbm/` 裡，放大 1.8x，當碉堡守軍 / 靜態敵兵。沒有動畫，要走路、開火得另外綁骨架或用程式擺動（上下浮動、轉向瞄準）。
- 網頁版：用 `Web/german_soldier.glb` + `Web/german_soldier_1024.jpg`，總共約 5.5 MB。
- 不要用 8192 原圖上網頁，9.4 MB 一張圖就吃掉快十分之一的 100 MB 預算。
