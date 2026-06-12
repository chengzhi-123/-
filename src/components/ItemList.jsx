/**
 * 一个通用的"项目卡片"列表，奖励 / 惩罚 / 兑换都用它。
 * tone 控制颜色风格，disabledFor(item) 决定按钮是否可点（兑换时积分不够会禁用）。
 */
export default function ItemList({ items, onPick, tone, disabledFor }) {
  const styles = TONES[tone]

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => {
        const disabled = disabledFor ? disabledFor(item) : false
        return (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
          >
            {item.emoji && (
              <span className="text-2xl leading-none">{item.emoji}</span>
            )}
            <div className="flex-1 text-sm text-slate-800">{item.label}</div>
            <div className={`text-sm font-semibold tabular-nums ${styles.value}`}>
              {formatPoints(item)}
            </div>
            <button
              onClick={() => onPick(item)}
              disabled={disabled}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white transition ${styles.btn} disabled:cursor-not-allowed disabled:bg-slate-300`}
            >
              {styles.action}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

const TONES = {
  emerald: {
    value: 'text-emerald-600',
    btn: 'bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700',
    action: '记一次',
  },
  rose: {
    value: 'text-rose-600',
    btn: 'bg-rose-500 hover:bg-rose-600 active:bg-rose-700',
    action: '记一次',
  },
  amber: {
    value: 'text-amber-600',
    btn: 'bg-amber-500 hover:bg-amber-600 active:bg-amber-700',
    action: '兑换',
  },
}

function formatPoints(item) {
  if (typeof item.cost === 'number') return `-${item.cost}`
  if (item.points > 0) return `+${item.points}`
  return `${item.points}`
}
