function formatTime(ts) {
  const d = new Date(ts)
  const today = new Date()
  const sameDay =
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  const time = d.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  })
  if (sameDay) return `今天 ${time}`
  const date = d.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
  return `${date} ${time}`
}

const KIND_BADGE = {
  reward: 'bg-emerald-50 text-emerald-700',
  penalty: 'bg-rose-50 text-rose-700',
  exchange: 'bg-amber-50 text-amber-700',
}

const KIND_LABEL = {
  reward: '奖励',
  penalty: '惩罚',
  exchange: '兑换',
}

export default function HistoryList({ entries, onUndo }) {
  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-400">
        还没有记录
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {entries.map((e, idx) => {
        const isLatest = idx === 0
        const sign = e.delta > 0 ? '+' : ''
        const deltaClass =
          e.delta > 0 ? 'text-emerald-600' : 'text-rose-600'

        return (
          <li
            key={e.id}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm"
          >
            <span
              className={`rounded-md px-1.5 py-0.5 text-xs ${KIND_BADGE[e.kind]}`}
            >
              {KIND_LABEL[e.kind]}
            </span>
            <span className="flex-1 truncate text-slate-700">{e.label}</span>
            <span className="text-xs text-slate-400">{formatTime(e.at)}</span>
            <span className={`w-12 text-right font-semibold tabular-nums ${deltaClass}`}>
              {sign}
              {e.delta}
            </span>
            {isLatest && (
              <button
                onClick={() => onUndo(e.id)}
                className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                title="撤销最近一条"
              >
                撤销
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
