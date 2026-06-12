# 积分记录

一个个人激励的小工具：把奖励、惩罚、兑换都标价成积分，每天点一点，自然攒下来或花掉。数据存在浏览器的 localStorage，刷新不丢。

## 功能

- **奖励模块**：学习时长、做题正确率、模考分、连续上升、早睡、喝水等条目，每点一次自动加分
- **惩罚模块**：学习不足、未完成计划、喝水不够、晚睡，对应扣分
- **兑换模块**：从文具到化妆品共 8 档商品，积分不够时按钮自动禁用
- 顶部实时显示当前积分和今日变动
- 历史流水：最近 100 条记录，最近一条可一键撤销
- 一键清空全部记录

所有积分规则都集中在 `src/data/items.js`，加项目或者改分值改这一个文件就行。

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
4. Deploy

### Netlify

1. 推到 GitHub 后在 Netlify 选 "Import from Git"
2. Build command 填 `npm run build`
3. Publish directory 填 `dist`

两边都会自动识别 Vite 项目。

## 目录结构

```
src/
├── components/
│   ├── PointsHeader.jsx     # 顶部余额卡
│   ├── TabSwitcher.jsx      # 奖励/惩罚/兑换切换
│   ├── ItemList.jsx         # 通用项目列表
│   └── HistoryList.jsx      # 历史流水
├── data/
│   └── items.js             # 所有积分规则
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── index.css
└── main.jsx
```
