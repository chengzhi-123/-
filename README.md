# 积分记录

一个多用户积分激励工具：把奖励、惩罚、兑换都标价成积分，每天点一点，自然攒下来或花掉。

数据存储在 Supabase PostgreSQL，支持多人使用。

## 功能

- **多用户**：创建/切换用户，查看其他用户的积分
- **奖励模块**：学习时长、做题正确率、模考分、连续上升、早睡、喝水等条目，每点一次自动加分
- **惩罚模块**：学习不足、未完成计划、喝水不够、晚睡，对应扣分
- **兑换模块**：从文具到化妆品共 8 档商品，积分不够时按钮自动禁用，兑换成功有闪光动画
- 顶部实时显示当前积分和今日变动
- **积分趋势图**：每日/每周/每月折线统计
- 历史流水：最近 100 条记录，最新一条可一键撤销
- 一键清空全部记录

所有积分规则都集中在 `src/data/items.js`，加项目或者改分值改这一个文件就行。

## 前置准备

### Supabase 数据库

1. 去 [supabase.com](https://supabase.com) 注册并创建项目
2. 在 SQL Editor 中执行 `database-setup.sql` 的内容（建表 + 权限）
3. 在项目 Settings → API 中复制 **Project URL** 和 **anon public key**
4. 在项目根目录创建 `.env` 文件（参考下方配置）

```bash
# .env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 本地开发

```bash
npm install
npm run dev
```

默认在 http://localhost:5173 打开。

## 构建

```bash
npm run build      # 产物在 dist/
npm run preview    # 预览构建产物
```

## 部署

### Vercel

1. 把项目推到 GitHub
2. 在 Vercel 新建 project，选择该仓库
3. Framework Preset 选 **Vite**，Build Command `npm run build`，Output Directory `dist`
4. 在 Environment Variables 中添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
5. Deploy

### Netlify

1. 推到 GitHub 后在 Netlify 选 "Import from Git"
2. Build command 填 `npm run build`
3. Publish directory 填 `dist`
4. 在环境变量中添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`

## 目录结构

```
src/
├── components/
│   ├── PointsHeader.jsx       # 顶部余额卡
│   ├── TabSwitcher.jsx        # 奖励/惩罚/兑换切换
│   ├── ItemList.jsx           # 通用项目列表
│   ├── HistoryList.jsx        # 历史流水
│   ├── StatsChart.jsx         # 积分趋势图
│   ├── ExchangeOverlay.jsx    # 兑换闪光动画
│   ├── OtherUsersCards.jsx    # 其他用户积分卡片
│   └── UserPicker.jsx         # 用户选择器
├── context/
│   └── UserContext.jsx        # 用户状态管理
├── data/
│   └── items.js               # 所有积分规则
├── hooks/
│   └── useLocalStorage.js     # localStorage 钩子
├── lib/
│   └── supabase.js            # Supabase 客户端
├── App.jsx
├── index.css
└── main.jsx
```
