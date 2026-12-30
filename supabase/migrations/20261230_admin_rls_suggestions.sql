-- Suggested RLS for admin-only access. DO NOT APPLY automatically.
-- Review against the live project ulfnzcniivkjtfaoxfmi before running anything.
-- This file is documentation of intended policy, not a deploy step.
--
-- Admin identity: JWT app_metadata.role = 'admin'.
-- Set that with the service role only, for example:
--   update auth.users
--   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
--   where email = 'admin@example.com';
-- user_metadata is writable by the signed-in user and must not grant admin.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

-- Helper: enable RLS, keep public read where noted, restrict writes to admins.
-- Repeat for each table the admin panel reads or writes.

-- Content tables that the public site may still read:
-- posts, team_members, services, case_studies, testimonials, site_media, media,
-- settings, lead_magnet_resources, keywords (if public tools need them).
-- Example for posts:
--   alter table public.posts enable row level security;
--   create policy posts_public_read on public.posts
--     for select using (is_published = true or public.is_admin());
--   create policy posts_admin_write on public.posts
--     for all using (public.is_admin()) with check (public.is_admin());

-- Admin-only tables (no anon read or write):
-- contact_submissions, leads, lead_interactions, lead_captures, lead_accesses,
-- event_checkins, connect_attendances, change_requests, telemetry_events,
-- agent_runs, workflow_runs, workflows, agents, conversations, messages,
-- integrations, system_settings, seo_audits, seo_leads, keyword_research_runs,
-- landing_page_templates, landing_pages_metadata, serp_tracking,
-- business_brains, brain_facts, knowledge_sources, ingest_jobs, brand_rules,
-- content_ideas, blog_drafts, published_articles, blog_management_dashboard,
-- posts_with_authors, profiles, page_views, generated_media, generation_analytics,
-- admin_sessions, resource_stats.
-- Example:
--   alter table public.contact_submissions enable row level security;
--   create policy contact_submissions_admin_all on public.contact_submissions
--     for all using (public.is_admin()) with check (public.is_admin());
-- Public forms that insert leads still need a tightly scoped insert policy
-- for anon, with no select/update/delete for anon.

-- Storage buckets used by the marketing site and admin media tools:
-- site-images, site-logos, site-videos, site-assets.
-- Keep public read for published marketing assets.
-- Restrict insert/update/delete to authenticated admins:
--   create policy storage_admin_write on storage.objects
--     for all to authenticated
--     using (public.is_admin())
--     with check (public.is_admin());
