# 3D Interactive Personal Card

一個基於 Three.js 和 React 的互動式 3D 個人名片，展示專業領域與技能。

## 功能特色

- **3D 場景探索**: 使用 WASD/方向鍵在 3D 空間中自由移動
- **互動熱點**: 點擊不同區域查看詳細資訊
- **響應式設計**: 同時支援桌面與手機裝置
- **流暢動畫**: 相機平滑過渡與物件動態效果
- **專業展示**: 涵蓋 3D 重建、軟體工程、機器人、投資理財、運動興趣等領域

## 技術架構

- **Next.js 16**: React 框架
- **React Three Fiber**: React 的 Three.js 渲染器
- **@react-three/drei**: Three.js 輔助工具
- **Zustand**: 輕量級狀態管理
- **Tailwind CSS**: 樣式設計
- **TypeScript**: 類型安全

## 專案結構

```
personal_card/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全域樣式
│   ├── layout.tsx         # 根佈局
│   └── page.tsx           # 首頁
├── components/            # 3D 組件
│   ├── CanvasScene.tsx   # 主場景容器
│   ├── World.tsx         # 3D 世界/場景物件
│   ├── Player.tsx        # 玩家移動控制
│   ├── Hotspots.tsx      # 互動熱點
│   └── CameraController.tsx # 相機控制
├── ui/                    # UI 組件
│   ├── InfoPanel.tsx     # 資訊面板
│   ├── Navigation.tsx    # 導航選單
│   └── LoadingScreen.tsx # 載入畫面
├── store/                 # 狀態管理
│   └── useStore.ts       # Zustand store
├── lib/                   # 工具函式
│   └── sceneConfig.ts    # 場景配置
└── public/
    └── models/           # 3D 模型檔案 (GLB/GLTF)
```

## 操作指南

### 桌面控制
- **W/↑**: 向前移動
- **S/↓**: 向後移動
- **A/←**: 向左移動
- **D/→**: 向右移動
- **Q**: 向左旋轉視角
- **E**: 向右旋轉視角
- **滑鼠點擊**: 點擊熱點進入對應區域

### 手機控制
- 使用導航選單快速跳轉到不同區域
- 點擊 3D 空間中的浮動熱點查看詳情

## 開始使用

### 安裝依賴
```bash
npm install
```

### 啟動開發伺服器
```bash
npm run dev
```

開啟瀏覽器訪問 [http://localhost:3000](http://localhost:3000)

### 建置生產版本
```bash
npm run build
npm start
```

## 自訂內容

### 修改個人資訊
編輯 `ui/InfoPanel.tsx` 中的 `panelContent` 物件來更新每個區域的內容。

### 調整場景配置
修改 `lib/sceneConfig.ts` 來調整：
- 相機預設位置
- 熱點配置
- 玩家移動參數
- 場景邊界

### 更換 3D 模型
1. 將 GLB/GLTF 模型檔案放入 `public/models/` 目錄
2. 在 `components/World.tsx` 中使用 `useGLTF` 載入模型
3. 確保模型經過優化（建議總面數 < 150k）

## 效能優化建議

### 3D 模型優化
- 使用 Blender 控制面數在 50k-150k 之間
- 烘焙光影與貼圖（AO, Roughness）
- 使用 gltfpack 壓縮 GLB 檔案
- 啟用 Meshopt 與 KTX2 壓縮

### 程式碼優化
- 減少即時光源數量
- 控制陰影品質
- 限制貼圖解析度
- 使用 dynamic import 載入 3D 組件

## 部署

### Vercel (推薦)
```bash
npm install -g vercel
vercel
```

### 其他平台
建置靜態檔案後部署到任何支援 Node.js 的平台：
```bash
npm run build
```

## 產生 QR Code
使用線上工具（如 qrcode-monkey.com）產生 QR code 指向部署後的網址，方便手機掃描訪問。

## 授權
ISC License

## 作者
Evan Chuan
