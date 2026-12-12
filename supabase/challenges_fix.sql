-- Stated challenges: safe, re-runnable fixes. Run once in the Supabase SQL editor.
-- Everything here is additive: it adds missing pieces and never removes your data.

-- 1) Storage bucket for file uploads on submissions (was the likely cause of "Upload failed").
insert into storage.buckets (id, name, public)
values ('challenge-submissions', 'challenge-submissions', true)
on conflict (id) do update set public = true;

drop policy if exists "stated_submissions_upload" on storage.objects;
create policy "stated_submissions_upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'challenge-submissions');

drop policy if exists "stated_submissions_read" on storage.objects;
create policy "stated_submissions_read" on storage.objects
  for select to public
  using (bucket_id = 'challenge-submissions');

-- 2) Table access for the apply and review flow (permissive policies only add access).
drop policy if exists "stated_sub_insert_own" on public.challenge_submissions;
create policy "stated_sub_insert_own" on public.challenge_submissions
  for insert to authenticated
  with check (submitted_by = auth.uid());

drop policy if exists "stated_sub_read_own" on public.challenge_submissions;
create policy "stated_sub_read_own" on public.challenge_submissions
  for select to authenticated
  using (submitted_by = auth.uid());

drop policy if exists "stated_sub_read_poster" on public.challenge_submissions;
create policy "stated_sub_read_poster" on public.challenge_submissions
  for select to authenticated
  using (exists (select 1 from public.challenges c where c.id = challenge_submissions.challenge_id and c.posted_by_user_id = auth.uid()));

drop policy if exists "stated_sub_update_poster" on public.challenge_submissions;
create policy "stated_sub_update_poster" on public.challenge_submissions
  for update to authenticated
  using (exists (select 1 from public.challenges c where c.id = challenge_submissions.challenge_id and c.posted_by_user_id = auth.uid()));

-- 3) Keep challenges.submission_count correct, whoever submits.
create or replace function public.stated_sync_submission_count() returns trigger
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  cid := coalesce(new.challenge_id, old.challenge_id);
  update public.challenges set submission_count = (select count(*) from public.challenge_submissions where challenge_id = cid) where id = cid;
  return null;
end $$;

-- Only add the trigger if the table has no counting trigger of its own already (avoids double counting).
do $$ begin
  if not exists (
    select 1 from pg_trigger
    where tgrelid = 'public.challenge_submissions'::regclass and not tgisinternal and tgname <> 'stated_sync_submission_count'
  ) then
    drop trigger if exists stated_sync_submission_count on public.challenge_submissions;
    create trigger stated_sync_submission_count
      after insert or delete on public.challenge_submissions
      for each row execute function public.stated_sync_submission_count();
  end if;
end $$;

-- One-off: correct the counter on existing challenges.
update public.challenges c set submission_count = (select count(*) from public.challenge_submissions s where s.challenge_id = c.id);
