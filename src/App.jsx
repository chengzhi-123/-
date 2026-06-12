import { useMemo, useState } from 'react'
import PointsHeader from './components/PointsHeader'
import TabSwitcher from './components/TabSwitcher'
import ItemList from './components/ItemList'
import HistoryList from './components/HistoryList'
import { useLocalStorage } from './hooks/useLocalStorage'
import { REWARDS, PENALTIES, EXCHANGES } from './data/items'

const STORAGE_KEY = 'points-app:entries'
const MAX_HISTORY = 100

function isToday(ts) {
  const d = new Date(ts)
  const now = new Date()
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  )
}

export default function App() {
  // entries 是流水：[{id, kind, itemId, label, delta, at}, ...] 按时间倒序保存
  const [entries, setEntries] = useLocalStorage(STORAGE_KEY, [])
  const [tab, setTab] = useState('reward')

  const balance = useMemo(
    () => entries.reduce((sum, e) => sum + e.delta, 0),
    [entries],
  )

  const todayDelta = useMemo(
    () => entries.filter((e) => isToday(e.at)).reduce((s, e) => s + e.delta, 0),
    [entries],
  )

  const addEntry = (kind, item) => {
    const delta =
      kind === 'exchange' ? -item.cost : item.points
    const entry = {
      id: crypto.randomUUID(),
      kind,
      itemId: item.id,
      label: item.label,
      delta,
      at: Date.now(),
    }
    setEntries((prev) => [entry, ...prev].slice(0, MAX_HISTORY))
  }

  const handleReward = (item) => addEntry('reward', item)
  const handlePenalty = (item) => addEntry('penalty', item)
  const handleExchange = (item) => {
    if (balance < item.cost) {
      // 兑换按钮已禁用，这里再保护一层
      return
    }
    if (!confirm(`确认用 ${item.cost} 积分兑换"${item.label}"？`)) return
    addEntry('exchange', item)
  }

  const undo = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <div className="mx-auto flex min-h-full max-w-xl flex-col gap-5 px-4 py-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          积分记录
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          每完成一件事就点一下，积分自动累计。
        </p>
      </header>

      <PointsHeader balance={balance} todayDelta={todayDelta} />

      <TabSwitcher value={tab} onChange={setTab} />

      <section>
        {tab === 'reward' && (
          <ItemList items={REWARDS} onPick={handleReward} tone="emerald" />
        )}
        {tab === 'penalty' && (
          <ItemList items={PENALTIES} onPick={handlePenalty} tone="rose" />
        )}
        {tab === 'exchange' && (
          <ItemList
            items={EXCHANGES}
            onPick={handleExchange}
            tone="amber"
            disabledFor={(item) => balance < item.cost}
          />
        )}
      </section>

      <section className="mt-2">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-medium text-slate-700">最近记录</h2>
          {entries.length > 0 && (
            <button
              onClick={() => {
                if (confirm('清空所有记录？积分会归零。')) setEntries([])
              }}
              className="text-xs text-slate-400 hover:text-rose-500"
            >
              清空全部
            </button>
          )}
        </div>
        <HistoryList entries={entries} onUndo={undo} />
      </section>
    </div>
  )
}
