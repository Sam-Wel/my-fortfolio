-- Adds draft/published support to blog_posts.
--
-- This file is NOT applied automatically. Copy/paste it into the Supabase
-- dashboard's SQL Editor (Project -> SQL Editor -> New query) and run it
-- once. Same reasoning as supabase/rls_policies.sql: schema changes can't
-- be made from the app itself.
--
-- Defaults to true so every existing post keeps showing up on the public
-- blog exactly as it does today -- nothing goes missing when this runs.
alter table blog_posts
  add column if not exists is_published boolean not null default true;

-- Without this, a "draft" would still be publicly readable by anyone
-- calling the Supabase REST API directly, even though the UI hides it.
-- Replaces the blanket public-read policy from rls_policies.sql with one
-- that respects is_published for anonymous readers; the admin (any
-- authenticated user) still sees drafts too.
drop policy if exists "Public can read blog_posts" on blog_posts;
create policy "Public can read published blog_posts" on blog_posts
  for select using (is_published = true or auth.role() = 'authenticated');

