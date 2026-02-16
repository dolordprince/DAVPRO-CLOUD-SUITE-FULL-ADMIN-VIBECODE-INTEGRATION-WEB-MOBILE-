
-- INITIAL SYSTEM TABLES
CREATE TABLE IF NOT EXISTS users_profile (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  full_name TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'pending')),
  storage_used BIGINT DEFAULT 0,
  storage_limit BIGINT DEFAULT 10737418240, -- 10GB default
  joined_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users_profile(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  size BIGINT NOT NULL,
  type TEXT,
  encryption_status TEXT DEFAULT 'AES-256',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS nextcloud_credentials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users_profile(id) ON DELETE CASCADE UNIQUE,
  server_url TEXT NOT NULL,
  username TEXT NOT NULL,
  app_password TEXT NOT NULL, -- Should be encrypted at app level
  last_verified TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users_profile(id) ON DELETE CASCADE,
  event TEXT NOT NULL,
  resource TEXT,
  severity TEXT DEFAULT 'low',
  ip_address TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SECURITY ENFORCEMENT: ROW LEVEL SECURITY
ALTER TABLE users_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE nextcloud_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- USERS_PROFILE POLICIES
CREATE POLICY "Users can view own profile" ON users_profile FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users_profile FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admin can view all profiles" ON users_profile FOR SELECT USING (
  EXISTS (SELECT 1 FROM users_profile WHERE id = auth.uid() AND role = 'admin')
);

-- FILES POLICIES
CREATE POLICY "User can view own files" ON files FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "User can upload own files" ON files FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "User can delete own files" ON files FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Admin can view all files" ON files FOR SELECT USING (
  EXISTS (SELECT 1 FROM users_profile WHERE id = auth.uid() AND role = 'admin')
);

-- NEXTCLOUD POLICIES
CREATE POLICY "User manage own nextcloud" ON nextcloud_credentials FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Admin view all nextcloud" ON nextcloud_credentials FOR SELECT USING (
  EXISTS (SELECT 1 FROM users_profile WHERE id = auth.uid() AND role = 'admin')
);

-- ACTIVITY LOGS POLICIES
CREATE POLICY "User view own activity" ON activity_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admin view all activity" ON activity_logs FOR SELECT USING (
  EXISTS (SELECT 1 FROM users_profile WHERE id = auth.uid() AND role = 'admin')
);
