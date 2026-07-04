// 积分项目配置。改积分数值或者加新项目都改这里。

export const REWARDS = [
  { id: 'study-5h', label: '学习时长 > 5 小时', points: 5 },
  { id: 'accuracy-80', label: '做题正确率 > 80%', points: 5 },
  { id: 'accuracy-90', label: '做题正确率 > 90%', points: 10 },
  { id: 'mock-70', label: '模考 > 70 分', points: 20 },
  { id: 'mock-75', label: '模考 > 75 分', points: 30 },
  { id: 'mock-80', label: '模考 > 80 分', points: 50 },
  { id: 'mock-90', label: '模考 > 90 分', points: 100 },
  { id: 'streak-3', label: '正确率连续 3 天上升', points: 5 },
  { id: 'streak-5', label: '正确率连续 5 天上升', points: 10 },
  { id: 'week-80', label: '正确率一周保持 80%', points: 10 },
  { id: 'week-90', label: '正确率一周保持 90%', points: 20 },
  { id: 'sleep', label: '早睡早起', points: 3 },
  { id: 'water', label: '喝水 1.5 升', points: 3 },
  { id: 'plan-done', label: '完成每日计划', points: 5 },
]

export const PENALTIES = [
  { id: 'study-short', label: '工作日学习时长 < 5 小时', points: -10 },
  { id: 'plan-miss', label: '未完成计划', points: -10 },
  { id: 'water-low', label: '喝水未满 1 升', points: -5 },
  { id: 'late-sleep', label: '超过 1 点睡', points: -10 },
]

export const EXCHANGES = [
  { id: 'stationery', label: '文具', cost: 5, emoji: '✏️' },
  { id: 'coffee', label: '咖啡', cost: 15, emoji: '☕' },
  { id: 'breakfast', label: '早餐（小K / 麦麦）', cost: 20, emoji: '🥐' },
  { id: 'lunch', label: '轻食 / 午饭', cost: 30, emoji: '🥗' },
  { id: 'bread', label: '面包', cost: 50, emoji: '🍞' },
  { id: 'jewelry', label: '饰品', cost: 100, emoji: '💍' },
  { id: 'clothes', label: '衣服', cost: 200, emoji: '👗' },
  { id: 'cosmetics', label: '化妆品', cost: 300, emoji: '💄' },
]
