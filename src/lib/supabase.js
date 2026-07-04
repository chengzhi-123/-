import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 检查是否配置了有效的 Supabase 凭证
const isPlaceholder =
  !supabaseUrl ||
  !supabaseAnonKey ||
  supabaseUrl.includes('your-project-id') ||
  supabaseAnonKey.includes('your-anon-key')

export const supabase = isPlaceholder
  ? null
  : createClient(supabaseUrl, supabaseAnonKey)

export const isConfigured = !isPlaceholder
