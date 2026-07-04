import { useState } from 'react'
import { useUser } from '../context/UserContext'

export default function UserPicker() {
  const { users, currentUser, loading, selectUser, createUser } = useUser()
  const [input, setInput] = useState('')
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setError('')
    setCreating(true)
    const result = await createUser(trimmed)
    setCreating(false)
    if (result) {
      setInput('')
    } else {
      setError('创建失败，请重试')
    }
  }

  const handleSelect = (e) => {
    const id = e.target.value
    if (!id) return
    const user = users.find((u) => u.id === id)
    if (user) selectUser(user)
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-500" />
        加载中...
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* 选择已有用户 */}
      <select
        value={currentUser?.id ?? ''}
        onChange={handleSelect}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="" disabled>
          选择用户
        </option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.username}
          </option>
        ))}
      </select>

      {/* 或创建新用户 */}
      <div className="flex gap-1">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleCreate()
          }}
          placeholder="新用户名"
          maxLength={20}
          className="w-28 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
        <button
          onClick={handleCreate}
          disabled={creating || !input.trim()}
          className="rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-600 active:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {creating ? '...' : '创建'}
        </button>
      </div>

      {error && <span className="text-xs text-rose-500">{error}</span>}
    </div>
  )
}
