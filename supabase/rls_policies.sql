-- Row Level Security policies for the my-portfolio Supabase project.
--
-- This file is NOT applied automatically. Copy/paste it into the Supabase
-- dashboard's SQL Editor (Project -> SQL Editor -> New query) and run it
-- once. It exists here purely for version-controlled documentation of what
-- access control is (or should be) configured server-side.
--
-- Model: public read, authenticated-only write. Since this is a
-- single-admin site with no public signup form anywhere in the app, only
-- the one manually-created admin account will ever be "authenticated".

alter table words enable row level security;
alter table languages enable row level security;
alter table translationmappings enable row level security;
alter table sewasew enable row level security;
alter table blog_posts enable row level security;

-- words
create policy "Public can read words" on words
  for select using (true);
create policy "Authenticated can insert words" on words
  for insert with check (auth.role() = 'authenticated');
create policy "Authenticated can update words" on words
  for update using (auth.role() = 'authenticated');
create policy "Authenticated can delete words" on words
  for delete using (auth.role() = 'authenticated');

-- languages
create policy "Public can read languages" on languages
  for select using (true);
create policy "Authenticated can insert languages" on languages
  for insert with check (auth.role() = 'authenticated');
create policy "Authenticated can update languages" on languages
  for update using (auth.role() = 'authenticated');
create policy "Authenticated can delete languages" on languages
  for delete using (auth.role() = 'authenticated');

-- translationmappings
create policy "Public can read translationmappings" on translationmappings
  for select using (true);
create policy "Authenticated can insert translationmappings" on translationmappings
  for insert with check (auth.role() = 'authenticated');
create policy "Authenticated can update translationmappings" on translationmappings
  for update using (auth.role() = 'authenticated');
create policy "Authenticated can delete translationmappings" on translationmappings
  for delete using (auth.role() = 'authenticated');

-- sewasew
create policy "Public can read sewasew" on sewasew
  for select using (true);
create policy "Authenticated can insert sewasew" on sewasew
  for insert with check (auth.role() = 'authenticated');
create policy "Authenticated can update sewasew" on sewasew
  for update using (auth.role() = 'authenticated');
create policy "Authenticated can delete sewasew" on sewasew
  for delete using (auth.role() = 'authenticated');

-- blog_posts
create policy "Public can read blog_posts" on blog_posts
  for select using (true);
create policy "Authenticated can insert blog_posts" on blog_posts
  for insert with check (auth.role() = 'authenticated');
create policy "Authenticated can update blog_posts" on blog_posts
  for update using (auth.role() = 'authenticated');
create policy "Authenticated can delete blog_posts" on blog_posts
  for delete using (auth.role() = 'authenticated');
