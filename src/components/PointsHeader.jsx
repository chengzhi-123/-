export default function PointsHeader({ balance, todayDelta }) {
  const sign = todayDelta > 0 ? '+' : ''
  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 p-6 text-white shadow-lg">
      <div className="text-xs uppercase tracking-widest text-white/70">
        当前积分
      </div>
      <div className="mt-1 flex items-baseline gap-3">
        <div className="text-5xl font-semibold tabular-nums">{balance}</div>
        <div className="text-sm tabular-nums text-white/85">
          今日 {sign}
          {todayDelta}
        </div>
      </div>
    </div>
  )
}
