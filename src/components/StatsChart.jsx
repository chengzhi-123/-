import { useState, useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const PERIODS = [
  { key: 'daily', label: '每日' },
  { key: 'weekly', label: '每周' },
  { key: 'monthly', label: '每月' },
]

/**
 * 根据流水数据，按日/周/月聚合 delta 累加值，返回 Recharts 所需格式。
 * 每周取周一为起点，每月取 1 号为起点。
 */
function aggregate(entries, period) {
  if (!entries || entries.length === 0) return []

  const groups = new Map()

  for (const e of entries) {
    const d = new Date(e.at)
    let key
    if (period === 'daily') {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    } else if (period === 'weekly') {
      // 取该日期所在周的周一
      const dayOfWeek = d.getDay()
      const diff = d.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
      const monday = new Date(d)
      monday.setDate(diff)
      key = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`
    } else {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    }

    groups.set(key, (groups.get(key) || 0) + e.delta)
  }

  const sorted = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([label, value]) => ({ label, value }))

  return sorted
}

const LABEL_FORMAT = {
  daily: (s) => s.slice(5),           // "MM-DD"
  weekly: (s) => s,                    // "YYYY-MM-DD"
  monthly: (s) => s,                   // "YYYY-MM"
}

export default function StatsChart({ entries }) {
  const [period, setPeriod] = useState('daily')

  const data = useMemo(() => aggregate(entries, period), [entries, period])

  if (!entries || entries.length === 0) return null

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-700">积分趋势</h3>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-0.5">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                period === p.key
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-400">暂无数据</div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickFormatter={(s) => LABEL_FORMAT[period](s)}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 8,
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.06)',
              }}
              labelFormatter={(s) => LABEL_FORMAT[period](s)}
              formatter={(value) => [`${value > 0 ? '+' : ''}${value}`, '积分变动']}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#6366f1"
              strokeWidth={2}
              dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
