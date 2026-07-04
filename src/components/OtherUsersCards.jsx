import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useUser } from '../context/UserContext'

export default function OtherUsersCards() {
  const { users, currentUser } = useUser()
  const [balances, setBalances] = useState({})

  const otherUsers = users.filter((u) => u.id !== currentUser?.id)

  const loadBalances = useCallback(async () => {
    if (otherUsers.length === 0 || !supabase) return
    const { data } = await supabase
      .from('entries')
      .select('user_id, delta')
      .in(
        'user_id',
        otherUsers.map((u) => u.id)
      )

    if (!data) return

    const map = {}
    for (const u of otherUsers) {
      map[u.id] = data.filter((e) => e.user_id === u.id).reduce((s, e) => s + e.delta, 0)
    }
    setBalances(map)
  }, [currentUser, users])

  useEffect(() => {
    loadBalances()
  }, [loadBalances])

  if (otherUsers.length === 0) return null

  return (
    <div className="mt-2">
      <h3 className="mb-2 text-sm font-medium text-slate-500">其他用户</h3>
      <div className="flex flex-wrap gap-2">
        {otherUsers.map((u) => (
          <div
            key={u.id}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm"
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 flex items-center justify-center text-xs font-semibold text-white">
              {u.username.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-slate-700">{u.username}</span>
            <span className="text-sm font-semibold tabular-nums text-indigo-600">
              {balances[u.id] != null
                ? `${balances[u.id] >= 0 ? '+' : ''}${balances[u.id]}`
                : '...'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
