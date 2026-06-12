const TABS = [
  { key: 'reward', label: '奖励', tone: 'emerald' },
  { key: 'penalty', label: '惩罚', tone: 'rose' },
  { key: 'exchange', label: '兑换', tone: 'amber' },
]

const ACTIVE = {
  reward: 'bg-emerald-500 text-white shadow',
  penalty: 'bg-rose-500 text-white shadow',
  exchange: 'bg-amber-500 text-white shadow',
}

export default function TabSwitcher({ value, onChange }) {
  return (
    <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
      {TABS.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
            value === t.key
              ? ACTIVE[t.key]
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
