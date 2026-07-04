-- 在 Supabase SQL Editor 中执行以下 SQL

-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 积分流水表
CREATE TABLE entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  item_id TEXT NOT NULL,
  label TEXT NOT NULL,
  delta INTEGER NOT NULL,
  at TIMESTAMPTZ DEFAULT now()
);

-- 索引：加速按用户 + 时间查询
CREATE INDEX idx_entries_user_at ON entries(user_id, at DESC);

-- RLS：允许匿名读写（简单用户名模式，无密码）
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "允许所有人读取用户"
  ON users FOR SELECT
  USING (true);

CREATE POLICY "允许所有人创建用户"
  ON users FOR INSERT
  WITH CHECK (true);

CREATE POLICY "允许所有人读取流水"
  ON entries FOR SELECT
  USING (true);

CREATE POLICY "允许所有人新增流水"
  ON entries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "允许所有人删除流水"
  ON entries FOR DELETE
  USING (true);
