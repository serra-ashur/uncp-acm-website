-- Run after creating the first user in Supabase Authentication > Users.
-- Replace the email below with the exact administrator email.
insert into public.admin_users (user_id, role)
select id, 'super_admin'
from auth.users
where email = 'replace-with-admin-email@example.com'
on conflict (user_id) do update set role = 'super_admin';

-- To provision another administrator manually:
-- 1. Create the user in Authentication > Users.
-- 2. Run the same insert, changing the email and role to 'admin' or 'editor'.
