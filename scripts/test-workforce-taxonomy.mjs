import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'covre-taxonomy-'));
try {
  // Pin the compiler to the same version as the repository typecheck.
  execFileSync('npx', ['--yes', '--package', 'typescript@5.8.3', 'tsc',
    '--target', 'ES2022', '--module', 'ES2022', '--strict', '--skipLibCheck',
    '--outDir', dir, 'src/app/data/workforceTaxonomy.ts'], { stdio: 'inherit' });
  const compiled = readFileSync(join(dir, 'workforceTaxonomy.js'), 'utf8');
  const t = await import('data:text/javascript;base64,' + Buffer.from(compiled).toString('base64'));
  assert.deepEqual(t.WORKER_ONBOARDING_ROLES, [
    'Caregiver', 'DSP', 'CNA', 'Medication Aide', 'LPN', 'RN',
    'Behavioral Health Tech', 'Home Health Aide', 'Personal Care Aide',
  ]);
  assert.deepEqual(t.PROVIDER_SHIFT_ROLES, [
    'CNA', 'DSP', 'LPN', 'RN', 'Medication Aide', 'Behavioral Health Tech',
  ]);
  assert.equal(new Set(t.PROFESSIONAL_ROLES.map(r => r.id)).size, t.PROFESSIONAL_ROLES.length);
  assert.equal(new Set(t.ENGAGEMENT_MODELS.map(r => r.id)).size, t.ENGAGEMENT_MODELS.length);
  assert.equal(new Set(t.CLINICAL_SPECIALTIES.map(r => r.id)).size, t.CLINICAL_SPECIALTIES.length);
  for (const r of t.PROFESSIONAL_ROLES) {
    assert.ok(t.WORKFORCE_FAMILIES.includes(r.family));
    if (r.availability === 'planned') {
      assert.ok(!t.WORKER_ONBOARDING_ROLES.includes(r.label));
      assert.ok(!t.isExistingShiftRole(r.label));
    }
  }
  for (const s of t.CLINICAL_SPECIALTIES) assert.ok(t.getProfessionalRole(s.roleId));
  assert.equal(t.getProfessionalRole('np').availability, 'planned');
  assert.equal(t.getRoleByLegacyLabel('RN').id, 'rn');
  assert.equal(t.getRoleByLegacyLabel('Nurse Practitioner (NP)'), undefined);
  assert.equal(t.getClinicalSpecialties('np').length, 8);
  assert.equal(t.getClinicalSpecialties('rn').length, 0);
  assert.ok(t.getClinicalSpecialties('np').some(s => s.id === 'pmhnp'));
  assert.deepEqual(t.ENGAGEMENT_MODELS.find(m => m.id === 'locum_tenens'),
    { id: 'locum_tenens', label: 'Locum tenens', workflow: 'assignment', availability: 'planned' });
  assert.equal(t.isExistingShiftRole('Locum tenens'), false);
  assert.equal(t.isExistingShiftRole('CNA'), true);
  assert.equal(t.isExistingShiftRole('unknown'), false);
  console.log('Workforce taxonomy contract checks passed.');
} finally {
  rmSync(dir, { recursive: true, force: true });
}
