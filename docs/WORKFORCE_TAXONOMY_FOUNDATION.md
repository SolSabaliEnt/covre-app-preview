# Workforce taxonomy — first engineering slice

This release is additive and intentionally does not enable new regulated work. It keeps all existing worker onboarding and provider shift role labels and ordering. A profession in the catalog does not grant credential verification or booking rights.

- Shared source: `src/app/data/workforceTaxonomy.ts`
- Consumers: worker Onboarding and provider PostShift.
- Stable identifiers classify profession, family, NP specialty, engagement, care setting and delivery model. Locum tenens is an assignment engagement model; not a role.
- Existing roles remain available exactly as before. Planned roles and engagement models are catalog-only.
- Existing persisted role strings and existing legacy `Role` type remain unchanged until all repository DTOs, filters, mock fixtures and database constraints are reconciled.
- Tests: `npm run test:taxonomy` and `npm run check`. Contract tests verify existing ordering, unique IDs, specialty links and planned-role exclusion.

## Next slice
Inventory the live role columns and constraints and reconcile role usage across matching, credentialing and provider/worker profiles. Design an additive, versioned catalog and assignment schema only after baseline and auth release gates pass. Add NP interest intake separately from qualification and booking. Do not create a duplicate shift/payment transaction or introduce unverified practitioner bookings.

No migration, live data changes, payments, or production deployment are part of this slice.
