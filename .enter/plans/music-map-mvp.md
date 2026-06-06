# Music Map · 音乐地图 MVP 实施计划

## Context
构建一个以陈奕迅歌曲为主题的音乐旅行地图 Web MVP。用户可以发现与歌曲关联的地点，查看详情，GPS 打卡，并查看个人足迹。数据存储使用 localStorage。

---

## Tech Stack 补充
- 新增依赖：`react-leaflet` + `leaflet`（免费地图）

---

## 设计系统
**主题**：深色氛围感 · 音乐旅行

**配色方案（更新 index.css）：**
- `--primary`: 深金色/琥珀 `38 92% 50%`（打卡金）
- `--background`: 深蓝黑 `220 25% 8%`
- `--card`: `220 20% 12%`
- `--accent`: 暖紫蓝 `250 70% 60%`（未打卡）
- `--checked`: 绿色 `142 70% 45%`（已打卡）
- `--hot`: 金色 `38 92% 50%`（热门地点）
- 自定义动画：`marker-pulse`, `card-slide-up`

---

## 数据文件

### `src/data/locations.ts`
20 个地点，含：
- id, name, lat, lng, country, city, description, cover（Unsplash URL）
- songs: [{ id, name, artist, year }]
- checkinCount（静态初始值）

**地点列表（Phase 1 · 20个）：**

香港：维多利亚港、铜锣湾、尖沙咀、中环、旺角、太平山顶
日本：富士山、东京塔、涩谷、新宿
中国大陆：上海外滩、北京故宫、广州珠江、深圳
海外：巴黎埃菲尔铁塔、伦敦大本钟、纽约时代广场

**关联歌曲示例：**
- 富士山 → 《富士山下》
- 维多利亚港 → 《香港地》《明年今日》
- 铜锣湾 → 《单车》
- 巴黎 → 《爱情转移》
- 上海 → 《浮夸》

### `src/data/useCheckins.ts`
localStorage hook，提供 `checkins[]`, `addCheckin()`, `hasCheckedIn()`

---

## 页面结构

```
src/
  pages/
    Index.tsx          → 重写为主地图页
    LocationDetail.tsx → 地点详情页 /location/:id
    CheckIn.tsx        → 打卡页 /checkin/:id
    Profile.tsx        → 我的足迹 /profile
  components/
    MapView.tsx        → Leaflet 地图 + 自定义 Marker
    LocationCard.tsx   → 点击 Marker 弹出卡片
    BottomNav.tsx      → 底部导航栏（地图/足迹）
    AchievementBadge.tsx → 成就徽章组件
```

---

## 页面详细设计

### 页面1：首页地图（Index.tsx）
- 全屏 Leaflet 地图，暗色地图瓦片（CartoDB Dark Matter）
- 自定义 SVG Marker：灰色=未打卡, 绿色=已打卡, 金色=热门
- 点击 Marker → 底部滑出 LocationCard（显示地点名、歌曲、打卡数、查看详情按钮）
- 顶部 Header：Logo + 标题 "Music Map"
- 底部导航 BottomNav

### 页面2：地点详情（LocationDetail.tsx）
- 顶部封面大图（contain + 渐变遮罩）
- 地点名 + 城市/国家
- 关联歌曲（音符图标 + 歌曲名 + 年份）
- 地点故事（描述文字）
- 打卡人数统计
- 用户照片墙（若有打卡记录则显示）
- 底部固定按钮："立即前往"（高德导航链接）+ "去打卡"
- 已打卡状态显示绿色 badge

### 页面3：打卡（CheckIn.tsx）
- 模拟 GPS 验证（网页环境下：浏览器 Geolocation API 获取位置，计算与目标距离，若 >200km 则允许"演示打卡"）
- 上传最多 3 张照片（FileReader 转 base64 存 localStorage）
- 100字文字输入
- 打卡成功动画 + 生成分享卡文案

### 页面4：我的足迹（Profile.tsx）
- 已打卡 N/20 进度
- 成就徽章列表（按地点解锁）
- 小型足迹地图（Leaflet，高亮已打卡地点）
- 打卡记录列表

---

## 路由更新（router.tsx）
```
/                    → Index（地图）
/location/:id        → LocationDetail
/checkin/:id         → CheckIn
/profile             → Profile
```

---

## 修改文件清单
1. `src/index.css` — 设计系统 tokens + 动画
2. `tailwind.config.ts` — 新增 color tokens
3. `src/router.tsx` — 添加新路由
4. `src/pages/Index.tsx` — 重写为地图主页
5. `src/pages/LocationDetail.tsx` — 新建
6. `src/pages/CheckIn.tsx` — 新建
7. `src/pages/Profile.tsx` — 新建
8. `src/components/MapView.tsx` — 新建
9. `src/components/LocationCard.tsx` — 新建
10. `src/components/BottomNav.tsx` — 新建
11. `src/components/AchievementBadge.tsx` — 新建
12. `src/data/locations.ts` — 新建（静态数据）
13. `src/hooks/useCheckins.ts` — 新建（localStorage）

---

## 验证方式
1. 首页地图加载，显示全球 20 个 Marker
2. 点击 Marker → 弹出 LocationCard
3. 进入详情页 → 信息完整展示
4. 打卡流程 → 完成后足迹页显示已打卡地点
5. 足迹页 → 地图高亮 + 成就徽章显示
