# Covre workforce platform direction

## Product decision
Covre is one healthcare workforce platform, not a collection of separate staffing apps. Preserve worker, provider and admin identities, credential passport, continuity and canonical money infrastructure. Locum tenens is an engagement model, not a clinical specialty.

## Architecture
Use a centralized, versioned catalog of professional roles, role-specific clinical specialties, engagement models, care settings and delivery modes. Store stable identifiers and preserve existing role strings during an additive migration. Allow multiple qualifications per worker. A credential claim is not proof of clinical eligibility.

- Shifts: per diem/PRN; keep the existing booking transaction.
- Assignments: locum tenens, block booking, local/travel contracts and interim leadership; use a parent assignment and recurring scheduled work tied to canonical bookings and timesheets.
- Placements: direct hire and temp/locum-to-perm, separately contracted.
- Shared: verified role and jurisdiction, credential and privilege gates, worker consent, provider ownership, continuity, immutable rate snapshots, invoices, earnings and ledger. No duplicate payment or booking path.

## Sequenced delivery
1. Restore real authentication on the actual Covre project; verify schema, role gates and ownership RLS. Reconcile the private repository's financial/operations code and migrations with this public frontend. Do not blindly merge histories or apply migrations.
2. Inventory existing role catalogs and implement a single typed taxonomy preserving current worker/provider behavior. Separate proposed, pilot and generally available professions and models.
3. Add NP/APP interest and provider locum requests as demand validation; do not imply clinical booking readiness.
4. Design assignment lifecycle, contract consent, recurring schedule, cancellations, extensions, timesheet grouping, rates and accounting idempotency. Reuse the canonical shift transaction or an explicitly reviewed transactional integration.
5. Add independent verification of license, certification, jurisdiction, practice authority, malpractice and site privileging as applicable. Require server-side eligibility before clinical booking and again before work starts. No sensitive documents in public storage.
6. Pilot managed Georgia NP placements only after operational, legal, insurance, security and payment readiness are verified. Start with primary care and behavioral health subject to demand validation.
7. Expand into allied health, local contracts, leadership, direct placement and enterprise workforce management only when each capability is proven.

## Release gates
- Preserve existing shift workflows, payment flags and ledger invariants.
- Verify migrations against actual Covre project, including continuity preflight/postflight. Do not run db push against unreconciled history.
- Test cross-tenant isolation, wrong-role sign-in, expired credentials, duplicate bookings, conflicting schedules and cancellation/extension outcomes.
- Production builds may not silently degrade to demo auth. Public keys only; never commit a service key.
- No real clinical placement or money movement without the required readiness gates.

This is an approved direction for planning, not an assertion that these features exist or are production-ready. Exact schema and launch scope require validation.
