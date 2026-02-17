# 開發指南

## 下一步開發建議

### 1. 整合真實 3D 模型

目前場景使用基礎幾何形狀作為占位符。建議製作真實的 3D 模型：

#### 在 Blender 中建立場景
1. 建立低多邊形房間/展示空間
2. 為每個區域設計獨特的視覺元素：
   - About 區：放置 avatar 模型
   - 3D Reconstruction 區：點雲或網格模型展示
   - Software 區：程式碼螢幕或電腦模型
   - Robotics 區：機器人模型
   - Finance 區：圖表展示板
   - Sport 區：運動器材模型

3. 模型命名規範：
   ```
   Hotspot_About
   Hotspot_3DReconstruction
   Hotspot_Software
   Hotspot_Robotics
   Hotspot_Finance
   Hotspot_Sport
   ```

4. 匯出為 GLB 格式
5. 放入 `public/models/room.glb`

#### 載入模型
在 `components/World.tsx` 中：
```typescript
import { useGLTF } from '@react-three/drei';

export default function World() {
  const { scene } = useGLTF('/models/room.glb');

  return <primitive object={scene} />;
}
```

### 2. 增強互動功能

#### Avatar 3D 模型
- 使用 Ready Player Me 或 VRoid Studio 建立個人 avatar
- 加入 idle 動畫循環
- 實作視線跟隨（看向玩家）

#### 點擊物件互動
```typescript
<mesh onClick={(e) => {
  e.stopPropagation();
  window.open('https://your-portfolio.com');
}}>
```

#### 社群連結整合
在資訊面板中加入真實的社群媒體連結：
- LinkedIn
- GitHub
- Email
- ArtStation
- Portfolio 網站

### 3. 手機體驗優化

#### 虛擬搖桿
安裝 `react-joystick-component`:
```bash
npm install react-joystick-component
```

在 `components/Player.tsx` 中整合觸控控制。

#### 效能監控
```bash
npm install @react-three/perf
```

在開發模式顯示 FPS 與效能指標。

#### 載入優化
- 實作漸進式載入
- 加入載入進度條
- 使用 Suspense boundaries

### 4. 視覺效果增強

#### 後製效果
```bash
npm install @react-three/postprocessing
```

加入：
- Bloom（光暈效果）
- Vignette（暗角）
- ChromaticAberration（色差）

#### 粒子系統
- 在熱點周圍加入粒子效果
- 建立環境粒子（灰塵、光點）

#### 動態天空
```typescript
<Environment preset="sunset" />
```

### 5. 音效設計

加入環境音效與互動回饋：
```bash
npm install use-sound
```

- 背景音樂（可選）
- 點擊熱點音效
- 移動腳步聲（可選）

### 6. SEO 與分享優化

#### Open Graph 標籤
在 `app/layout.tsx` 加入：
```typescript
export const metadata = {
  title: '3D Card | Evan Chuan',
  description: '3D Reconstruction & Software Engineer',
  openGraph: {
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};
```

#### 生成預覽圖
使用 three.js 的 screenshot 功能生成 OG image。

### 7. 分析與追蹤

#### Google Analytics
```bash
npm install @next/third-parties
```

追蹤使用者互動：
- 訪問的區域
- 停留時間
- 裝置類型

### 8. 多語言支援

使用 i18n 實作中英文切換：
- 繁體中文（預設）
- English

### 9. 建立管理後台

使用 CMS（如 Sanity 或 Contentful）讓內容可動態更新，無需重新部署。

### 10. PWA 支援

讓網站可以安裝到手機主畫面：
```bash
npm install next-pwa
```

## 技術債務與優化

- [ ] 實作錯誤邊界（Error Boundaries）
- [ ] 加入單元測試（Vitest）
- [ ] 建立 Storybook 展示 UI 組件
- [ ] 加入 ESLint 與 Prettier
- [ ] 設定 CI/CD pipeline
- [ ] 實作 A/B 測試

## 效能基準

目標效能指標：
- **Desktop**: 60 FPS 穩定
- **Mobile (4G)**: 30+ FPS
- **載入時間**: < 3 秒（Fast 3G）
- **總檔案大小**: < 5MB

## 問題排查

### 常見問題

1. **Three.js 在 SSR 中報錯**
   - 確保使用 `dynamic import` 與 `ssr: false`

2. **手機效能不佳**
   - 減少面數與燈光
   - 關閉陰影
   - 降低貼圖解析度

3. **相機控制衝突**
   - 確保 Player 與 CameraController 協調
   - 在 focus 模式禁用 player 控制

4. **熱點點擊無反應**
   - 檢查 raycaster 設定
   - 確保 mesh 有正確的 geometry

## 開發工具推薦

- **3D**: Blender, Cinema 4D
- **壓縮**: gltfpack, Draco
- **測試**: Chrome DevTools, WebGL Inspector
- **效能**: Stats.js, @react-three/perf
- **除錯**: Leva (GUI controls)
