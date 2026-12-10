# Blueprints

藍圖在 UE 編輯器裡做，這裡只留設計說明，.uasset 是二進位檔。

- BP_PlayerSoldier：移動、衝刺、匍匐、開火、壓制反應
- BP_SquadMate：跟隨 / 原地待命、幫忙壓制、指引下一個掩體
- BP_MGBunker：MG42 射界、壓制值、被清掉後的狀態
- BP_LandingCraft：開場演出、船門、海浪
- BP_ObjectiveHUD：左上角目標、壓制條、檢查點提示

C++ 底層在 `Source/NormandyChapterZero/NormandyChapterZeroGameModeBase`，目標與壓制邏輯先寫在那裡，藍圖再接上去。
