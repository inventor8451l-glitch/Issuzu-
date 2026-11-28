# Isuzu Motors Supabase project

Project ref: `ettkizcfdvhrhxedzgpx`. This is separate from Swan Tickets.

Hosted migrations:
- `20261128191437_initial_marketplace_schema`
- `20261128191452_policy_and_index_tuning`

The `vehicle-media` Storage bucket is public for reads; uploads and mutations require an active row in `public.admin_users`. Keep all future SQL changes in version control and apply them only to this project.