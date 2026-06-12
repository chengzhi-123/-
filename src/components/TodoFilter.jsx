const FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '未完成' },
  { key: 'done', label: '已完成' },
]

export default function TodoFilter({ filter, onChange, remaining, onClearDone, hasDone }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
      <span>剩余 {remaining} 项</span>

      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`rounded-md px-3 py-1 transition ${
              filter === f.key
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearDone}
        disabled={!hasDone}
        className="rounded-md px-2 py-1 transition enabled:hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        清除已完成
      </button>
    </div>
  )
}
