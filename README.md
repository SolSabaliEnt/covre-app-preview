# Covre

Frontend for **Covre** — mobile-first care staffing (workers, providers, and admin tooling).

**Public entry routes**

- Care workers / applicants: `/apply`
- Facilities / providers: `/facillities` (alias `/facilities` → `/facillities`)
- Admin: `/auth/admin`
- Legacy combined auth: `/auth`

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Continuity rollout

Before deploying the continuity migrations to Supabase, use [`docs/COVRE_CONTINUITY_ROLLOUT.md`](docs/COVRE_CONTINUITY_ROLLOUT.md). The bundle has explicit preflight/postflight checks and must only be applied to the actual Covre project after the marketplace baseline is present.

## GitHub Pages / real authentication

The public application uses GitHub Pages with the custom domain `joincovre.com`. The deployment workflow builds explicitly in Supabase mode and stops if the public client configuration is missing or points at another project. Local development can still opt into mock mode.

Set these in repository Settings → Secrets and variables → Actions (or in the `github-pages` environment):

- Variable `VITE_SUPABASE_URL`: `https://ultpotqndjlhqpffndlm.supabase.co`.
- Secret or variable `VITE_SUPABASE_ANON_KEY`: an enabled Covre publishable or legacy anon key. Do not use a service role or secret key.

In the Covre Supabase Auth URL Configuration, verify Site URL `https://joincovre.com` and the exact allowed redirect destinations required by worker and provider auth. Review existing redirects before removing obsolete ones. Do not change RLS to get sign-in working.

Before merging or enabling production auth: verify the actual database schema, role assignment, RLS, and credentials, and run worker/provider/admin sign-in and wrong-role smoke tests with test accounts. See [workforce platform direction](docs/COVRE_WORKFORCE_PLATFORM_DIRECTION.md).
