# UNCP ACM Student Chapter Website

A student-led chapter website built with Next.js, TypeScript, Tailwind CSS, and Supabase.

This is an independently maintained student-organization website, not an official UNC Pembroke university website.

## Included

* Public home, about, events, projects, resources, and contact pages
* Membership inquiry form
* Supabase Auth administrator login
* Protected admin dashboard
* Content management for events, projects, announcements, officers, and resources
* Membership inquiry review and status updates
* Supabase SQL schema and Row Level Security policies
* Middleware-based Supabase session refresh

## 1\. Requirements

* Node.js 20.9 or newer
* npm
* A Supabase account and project
* GitHub account (for deployment)
* Vercel account (for hosting)

## 2\. Install

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your Supabase project URL and publishable/anon key.

Do not put a Supabase service-role key in a `NEXT\_PUBLIC\_` variable or commit secrets to Git.

## 3\. Configure Supabase

1. Create a Supabase project.
2. Open SQL Editor.
3. Run the complete contents of `supabase/schema.sql`.
4. In Authentication settings, disable public signups if this project is only for manually provisioned administrators.
5. Set the site URL and allowed redirect URLs for local and production environments.

## 4\. Create the first administrator

1. In Supabase Dashboard, open Authentication > Users.
2. Add a user with the administrator's email.
3. Use the SQL Editor to assign the first super-admin role:

```sql
insert into public.admin\_users (user\_id, role)
select id, 'super\_admin'
from auth.users
where email = 'replace-with-your-admin-email'
on conflict (user\_id) do update set role = 'super\_admin';
```

Use the exact email used to create the Auth user. Do not create a public administrator registration form.

Additional administrators are manually created in Authentication > Users, then assigned one of `admin` or `editor` in `public.admin\_users`. Only super admins can manage roles through database policy; this starter intentionally leaves account provisioning manual.

## 5\. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

## 6\. Routes

Public:

* `/`
* `/about`
* `/events`
* `/projects`
* `/resources`
* `/contact`

Admin:

* `/admin/login`
* `/admin`
* `/admin/events`
* `/admin/projects`
* `/admin/announcements`
* `/admin/officers`
* `/admin/resources`
* `/admin/inquiries`

## 7\. Before production

This is a working starter, not a completed compliance/security review. Before collecting real student information:

* Add CAPTCHA or equivalent bot protection and server-side rate limiting to the inquiry endpoint.
* Add a privacy notice explaining retention, access, and deletion of inquiry data.
* Confirm chapter and university permission for logos and trademarks.
* Replace placeholder content with verified chapter details.
* Add password recovery and an administrator offboarding process.
* Review Supabase Auth settings, RLS policies, and production redirect URLs.
* Test with separate super-admin, admin, editor, and anonymous accounts.
* Configure backups and a data-retention policy.
* Add error monitoring and analytics only if desired and with appropriate privacy notice.

## Branding note

The visual palette is a proposed black-and-gold chapter design. The UNCP logo is not included; add only an approved logo asset to `public/brand/` after confirming usage permission. The site must not imply that it is operated by or is the official website of the university.



1

