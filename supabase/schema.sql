-- جداول موقع أدوات الذكاء الاصطناعي (عبدالله مصلح)
-- الصق هذا الملف في Supabase > SQL Editor ثم Run، وبعده الصق seed-tools.sql
create table if not exists public.tools (
  id bigserial primary key,
  category text not null,
  name text not null,
  company text default '',
  description text default '',
  pricing text default '',
  arabic text default '',
  has_free boolean default false,
  strong_arabic boolean default false,
  url text default '',
  extra_links jsonb default '[]'::jsonb,
  click_count bigint default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists public.ratings (
  id bigserial primary key,
  tool_id bigint references public.tools(id) on delete cascade,
  visitor_id text not null,
  rating int check (rating between 1 and 5),
  comment text default '',
  created_at timestamptz default now(),
  unique (tool_id, visitor_id)
);
create table if not exists public.subscribers (
  id bigserial primary key,
  email text unique not null,
  created_at timestamptz default now()
);
create table if not exists public.visits (
  id bigserial primary key,
  visitor_id text,
  created_at timestamptz default now()
);
create table if not exists public.news_items (
  id bigserial primary key,
  title text not null,
  summary text default '',
  source text default '',
  url text default '',
  category text default 'عام',
  published_at timestamptz,
  created_at timestamptz default now()
);
-- الخادم يتصل مباشرة بقاعدة البيانات (DATABASE_URL) ولا يستخدم مفاتيح anon،
-- لذلك نبقي RLS مفعّلاً بلا سياسات عامة: لا وصول مباشر من المتصفح للجداول.
alter table public.tools enable row level security;
alter table public.ratings enable row level security;
alter table public.subscribers enable row level security;
alter table public.visits enable row level security;
alter table public.news_items enable row level security;
