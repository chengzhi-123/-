import { useEffect, useState } from 'react'

/**
 * 把状态同步到 localStorage 的小钩子。
 * 读不到或解析失败时回退到 initialValue。
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw !== null ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 配额满了之类的就忽略，不影响主流程
    }
  }, [key, value])

  return [value, setValue]
}
