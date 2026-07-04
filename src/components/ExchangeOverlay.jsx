import { useEffect, useState } from 'react'

export default function ExchangeOverlay({ show }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), 1500)
      return () => clearTimeout(timer)
    }
  }, [show])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      {/* 闪光背景 */}
      <div className="absolute inset-0 animate-flash-bg bg-white/60" />

      {/* 中间提示 */}
      <div className="relative z-10 animate-pop-in rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-8 py-6 text-center shadow-2xl">
        <div className="text-5xl">✨</div>
        <div className="mt-2 text-lg font-semibold text-white">兑换成功！</div>
      </div>

      {/* 四角闪光粒子 */}
      <Spark x="top-8 left-8" delay="0s" />
      <Spark x="top-8 right-8" delay="0.2s" />
      <Spark x="bottom-8 left-8" delay="0.4s" />
      <Spark x="bottom-8 right-8" delay="0.6s" />
    </div>
  )
}

function Spark({ x, delay }) {
  return (
    <div
      className={`absolute ${x} h-3 w-3 animate-spark`}
      style={{ animationDelay: delay }}
    >
      <div className="h-full w-full rounded-full bg-yellow-300 shadow-lg shadow-yellow-300/60" />
    </div>
  )
}
