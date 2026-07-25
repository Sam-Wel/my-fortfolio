-- Creates a public Storage bucket for images embedded in blog posts.
--
-- This file is NOT applied automatically. Copy/paste it into the Supabase
-- dashboard's SQL Editor and run it once, same as the other files in this
-- folder. After running, the rich text editor's image button will upload
-- to this bucket and embed the resulting public URL in the post content.

insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

-- Anyone can view images (they're embedded in public blog posts), but only
-- an authenticated session (the admin) can upload/replace/delete them --
-- mirrors the same public-read/authenticated-write model used for the
-- database tables in rls_policies.sql.
create policy "Public can read blog-images" on storage.objects
  for select using (bucket_id = 'blog-images');

create policy "Authenticated can upload blog-images" on storage.objects
  for insert with check (bucket_id = 'blog-images' and auth.role() = 'authenticated');

create policy "Authenticated can update blog-images" on storage.objects
  for update using (bucket_id = 'blog-images' and auth.role() = 'authenticated');

create policy "Authenticated can delete blog-images" on storage.objects
  for delete using (bucket_id = 'blog-images' and auth.role() = 'authenticated');
