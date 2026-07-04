import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase, isConfigured } from '../lib/supabase'
import { useLocalStorage } from '../hooks/useLocalStorage'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [savedUserId, setSavedUserId] = useLocalStorage('points-app:user-id', null)

  const loadUsers = useCallback(async () => {
    if (!supabase) return
    const { data } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: true })
    if (data) setUsers(data)
  }, [])

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false)
      return
    }
    ;(async () => {
      setLoading(true)
      await loadUsers()
      setLoading(false)
    })()
  }, [loadUsers])

  useEffect(() => {
    if (!loading && savedUserId && users.length > 0) {
      const found = users.find((u) => u.id === savedUserId)
      if (found) setCurrentUser(found)
    }
  }, [loading, savedUserId, users])

  const selectUser = useCallback(
    (user) => {
      setCurrentUser(user)
      setSavedUserId(user.id)
    },
    [setSavedUserId]
  )

  const createUser = useCallback(
    async (username) => {
      if (!supabase) return null
      const trimmed = username.trim()
      if (!trimmed) return null

      const existing = users.find((u) => u.username === trimmed)
      if (existing) {
        selectUser(existing)
        return existing
      }

      const { data, error } = await supabase
        .from('users')
        .insert({ username: trimmed })
        .select()
        .single()

      if (error) {
        if (error.code === '23505') {
          await loadUsers()
          const retry = users.find((u) => u.username === trimmed)
          if (retry) {
            selectUser(retry)
            return retry
          }
        }
        return null
      }

      await loadUsers()
      selectUser(data)
      return data
    },
    [users, selectUser, loadUsers]
  )

  return (
    <UserContext.Provider
      value={{ users, currentUser, loading, selectUser, createUser, refreshUsers: loadUsers }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser 必须在 UserProvider 内使用')
  return ctx
}
