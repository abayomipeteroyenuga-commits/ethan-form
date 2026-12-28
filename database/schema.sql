CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS app_users(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),email TEXT NOT NULL UNIQUE,password_hash TEXT NOT NULL,display_name TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE TABLE IF NOT EXISTS app_sessions(token_hash TEXT PRIMARY KEY,user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,expires_at TIMESTAMPTZ NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX IF NOT EXISTS app_sessions_user_idx ON app_sessions(user_id);
CREATE TABLE IF NOT EXISTS forms(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),owner_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,title TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',slug TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN('draft','published','archived')),schema JSONB NOT NULL DEFAULT '[]',settings JSONB NOT NULL DEFAULT '{}',created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX IF NOT EXISTS forms_owner_updated_idx ON forms(owner_id,updated_at DESC);
CREATE TABLE IF NOT EXISTS form_submissions(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),form_id UUID NOT NULL REFERENCES forms(id) ON DELETE CASCADE,answers JSONB NOT NULL DEFAULT '{}',respondent_email TEXT,ip_hash TEXT,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX IF NOT EXISTS submissions_form_created_idx ON form_submissions(form_id,created_at DESC);
CREATE INDEX IF NOT EXISTS submissions_rate_idx ON form_submissions(form_id,ip_hash,created_at DESC);
