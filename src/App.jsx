import { useState, useEffect, useCallback, useMemo } from 'react'
import { supabase, isConfigured } from './lib/supabase'
import { useUser } from './context/UserContext'
import PointsHeader from './components/PointsHeader'
import TabSwitcher from './components/TabSwitcher'
import ItemList from './components/ItemList'
import HistoryList from './components/HistoryList'
import StatsChart from './components/StatsChart'
import ExchangeOverlay from './components/ExchangeOverlay'
import OtherUsersCards from './components/OtherUsersCards'
import { REWARDS, PENALTIES, EXCHANGES } from './data/items'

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
  const { currentUser } = useUser()
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('reward')
  const [showFlash, setShowFlash] = useState(0) // 用数字触发（每次递增就重新播放动画）

  // 从 Supabase 加载当前用户的流水
  const loadEntries = useCallback(async () => {
    if (!currentUser) return
    setLoading(true)
    const { data } = await supabase
      .from('entries')
      .select('*')
      .eq('user_id', currentUser.id)
      .order('at', { ascending: false })
      .limit(MAX_HISTORY)
    setEntries(data ?? [])
    setLoading(false)
  }, [currentUser])

  useEffect(() => {
    loadEntries()
  }, [loadEntries])

  const balance = useMemo(
    () => entries.reduce((sum, e) => sum + e.delta, 0),
    [entries]
  )

  const todayDelta = useMemo(
    () => entries.filter((e) => isToday(e.at)).reduce((s, e) => s + e.delta, 0),
    [entries]
  )

  const addEntry = async (kind, item) => {
    if (!currentUser) return
    const delta = kind === 'exchange' ? -item.cost : item.points
    const entry = {
      user_id: currentUser.id,
      kind,
      item_id: item.id,
      label: item.label,
      delta,
      at: new Date().toISOString(),
    }

    const { data, error } = await supabase
      .from('entries')
      .insert(entry)
      .select()
      .single()

    if (error) {
      console.error('写入失败:', error)
      return
    }

    setEntries((prev) => [data, ...prev].slice(0, MAX_HISTORY))
  }

  const handleReward = (item) => addEntry('reward', item)
  const handlePenalty = (item) => addEntry('penalty', item)

  const handleExchange = async (item) => {
    if (balance < item.cost) return
    if (!confirm(`确认用 ${item.cost} 积分兑换"${item.label}"？`)) return
    await addEntry('exchange', item)
    setShowFlash((n) => n + 1) // 触发闪光动画
  }

  const undo = async (id) => {
    const { error } = await supabase.from('entries').delete().eq('id', id)
    if (error) {
      console.error('撤销失败:', error)
      return
    }
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }

  // Supabase 未配置时显示引导
  if (!isConfigured) {
    return (
      <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-6 px-4 py-8">
        <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
          积分记录
        </h1>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800 space-y-3">
          <p className="font-medium">需要配置 Supabase 数据库</p>
          <ol className="list-decimal pl-4 space-y-1 text-amber-700">
            <li>去 <a href="https://supabase.com" className="underline" target="_blank">supabase.com</a> 注册并创建项目</li>
            <li>在 SQL Editor 中执行 <code className="rounded bg-amber-100 px-1 text-xs">database-setup.sql</code></li>
            <li>复制项目 Settings → API 中的 URL 和 anon key</li>
            <li>填入项目根目录 <code className="rounded bg-amber-100 px-1 text-xs">.env</code> 文件</li>
          </ol>
        </div>
        <p className="text-xs text-slate-400">配置完成后刷新页面即可使用</p>
      </div>
    )
  }

  // 没有选用户时只显示用户选择界面
  if (!currentUser) {
    return (
      <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-6 px-4 py-8">
        <div>
          <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
            积分记录
          </h1>
          <p className="mt-1 text-center text-sm text-slate-500">
            选择或创建一个用户开始使用
          </p>
        </div>
        <UserPickerFull />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="mx-auto flex min-h-full max-w-xl items-center justify-center px-4">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-500" />
          加载数据...
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-full max-w-xl flex-col gap-4 px-4 py-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          积分记录
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          每完成一件事就点一下，积分自动累计。
        </p>
      </header>

      <UserPickerInline />

      <PointsHeader balance={balance} todayDelta={todayDelta} />

      <StatsChart entries={entries} />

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
              onClick={async () => {
                if (!confirm('清空所有记录？积分会归零。')) return
                const { error } = await supabase
                  .from('entries')
                  .delete()
                  .eq('user_id', currentUser.id)
                if (!error) setEntries([])
              }}
              className="text-xs text-slate-400 hover:text-rose-500"
            >
              清空全部
            </button>
          )}
        </div>
        <HistoryList entries={entries} onUndo={undo} />
      </section>

      <OtherUsersCards />

      <ExchangeOverlay show={showFlash} />
    </div>
  )
}

// 未选用户时的完整用户选择界面
function UserPickerFull() {
  const { users, createUser, selectUser } = useUser()
  const [input, setInput] = useState('')
  const [creating, setCreating] = useState(false)

  const handleCreate = async () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setCreating(true)
    await createUser(trimmed)
    setCreating(false)
    setInput('')
  }

  return (
    <div className="w-full max-w-sm space-y-4">
      {/* 已有用户列表 */}
      {users.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-slate-400">已有用户</p>
          {users.map((u) => (
            <button
              key={u.id}
              onClick={() => selectUser(u)}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 text-sm font-semibold text-white">
                {u.username.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-slate-700">{u.username}</span>
            </button>
          ))}
        </div>
      )}

      {/* 创建新用户 */}
      <div>
        <p className="mb-2 text-xs text-slate-400">或创建新用户</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate()
            }}
            placeholder="输入用户名"
            maxLength={20}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          <button
            onClick={handleCreate}
            disabled={creating || !input.trim()}
            className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-600 active:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {creating ? '...' : '创建'}
          </button>
        </div>
      </div>
    </div>
  )
}

// 选好用户后的顶部切换条
function UserPickerInline() {
  const { users, currentUser, selectUser, createUser } = useUser()
  const [input, setInput] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  const handleCreate = async () => {
    const trimmed = input.trim()
    if (!trimmed) return
    await createUser(trimmed)
    setInput('')
    setShowCreate(false)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-slate-400">当前用户</span>
      <select
        value={currentUser?.id ?? ''}
        onChange={(e) => {
          const user = users.find((u) => u.id === e.target.value)
          if (user) selectUser(user)
        }}
        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-sm text-slate-700 shadow-sm outline-none focus:border-indigo-400"
      >
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.username}
          </option>
        ))}
      </select>

      {!showCreate ? (
        <button
          onClick={() => setShowCreate(true)}
          className="text-xs text-indigo-500 hover:text-indigo-600"
        >
          + 新建
        </button>
      ) : (
        <div className="flex gap-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate()
            }}
            placeholder="新用户名"
            maxLength={20}
            className="w-24 rounded border border-slate-200 px-2 py-1 text-xs outline-none focus:border-indigo-400"
          />
          <button
            onClick={handleCreate}
            disabled={!input.trim()}
            className="rounded bg-indigo-500 px-2 py-1 text-xs text-white hover:bg-indigo-600 disabled:bg-slate-300"
          >
            确定
          </button>
          <button
            onClick={() => setShowCreate(false)}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            取消
          </button>
        </div>
      )}
    </div>
  )
}
