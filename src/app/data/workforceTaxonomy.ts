/** Workforce qualifications are distinct from authentication/account roles.
 * IDs are stable internal identifiers; legacy labels remain unchanged on existing writes.
 * Catalog presence or interest is never evidence of qualification or booking eligibility.
 */
export const WORKFORCE_TAXONOMY_VERSION = 1;

export const WORKFORCE_FAMILIES = [
  'direct_care', 'nursing', 'advanced_practice', 'physician',
  'allied_health', 'behavioral_health', 'clinical_leadership',
] as const;
export type WorkforceFamily = typeof WORKFORCE_FAMILIES[number];
type RoleAvailability = 'existing' | 'planned';
type RoleDefinition = {
  id: string;
  label: string;
  family: WorkforceFamily;
  availability: RoleAvailability;
};

export const PROFESSIONAL_ROLES = [
  { id: 'caregiver', label: 'Caregiver', family: 'direct_care', availability: 'existing' },
  { id: 'dsp', label: 'DSP', family: 'direct_care', availability: 'existing' },
  { id: 'cna', label: 'CNA', family: 'direct_care', availability: 'existing' },
  { id: 'medication_aide', label: 'Medication Aide', family: 'direct_care', availability: 'existing' },
  { id: 'lpn', label: 'LPN', family: 'nursing', availability: 'existing' },
  { id: 'rn', label: 'RN', family: 'nursing', availability: 'existing' },
  { id: 'behavioral_health_tech', label: 'Behavioral Health Tech', family: 'behavioral_health', availability: 'existing' },
  { id: 'home_health_aide', label: 'Home Health Aide', family: 'direct_care', availability: 'existing' },
  { id: 'personal_care_aide', label: 'Personal Care Aide', family: 'direct_care', availability: 'existing' },
  { id: 'np', label: 'Nurse Practitioner (NP)', family: 'advanced_practice', availability: 'planned' },
  { id: 'pa', label: 'Physician Assistant (PA)', family: 'advanced_practice', availability: 'planned' },
  { id: 'crna', label: 'CRNA', family: 'advanced_practice', availability: 'planned' },
  { id: 'cnm', label: 'Certified Nurse-Midwife', family: 'advanced_practice', availability: 'planned' },
  { id: 'cns', label: 'Clinical Nurse Specialist', family: 'advanced_practice', availability: 'planned' },
  { id: 'physician', label: 'Physician', family: 'physician', availability: 'planned' },
  { id: 'pt', label: 'Physical Therapist', family: 'allied_health', availability: 'planned' },
  { id: 'ot', label: 'Occupational Therapist', family: 'allied_health', availability: 'planned' },
  { id: 'slp', label: 'Speech-Language Pathologist', family: 'allied_health', availability: 'planned' },
  { id: 'rt', label: 'Respiratory Therapist', family: 'allied_health', availability: 'planned' },
  { id: 'radiologic_technologist', label: 'Radiologic Technologist', family: 'allied_health', availability: 'planned' },
  { id: 'medical_lab_scientist', label: 'Medical Laboratory Scientist', family: 'allied_health', availability: 'planned' },
  { id: 'bcba', label: 'BCBA', family: 'behavioral_health', availability: 'planned' },
  { id: 'rbt', label: 'RBT', family: 'behavioral_health', availability: 'planned' },
  { id: 'lcsw', label: 'LCSW', family: 'behavioral_health', availability: 'planned' },
  { id: 'lpc', label: 'Licensed Professional Counselor', family: 'behavioral_health', availability: 'planned' },
  { id: 'psychologist', label: 'Psychologist', family: 'behavioral_health', availability: 'planned' },
  { id: 'director_of_nursing', label: 'Director of Nursing', family: 'clinical_leadership', availability: 'planned' },
  { id: 'nurse_manager', label: 'Nurse Manager', family: 'clinical_leadership', availability: 'planned' },
  { id: 'mds_coordinator', label: 'MDS Coordinator', family: 'clinical_leadership', availability: 'planned' },
] as const satisfies readonly RoleDefinition[];

export type ProfessionalRole = typeof PROFESSIONAL_ROLES[number];
export type ProfessionalRoleId = ProfessionalRole['id'];
export type ExistingRole = Extract<ProfessionalRole, { availability: 'existing' }>;
export type ExistingRoleLabel = ExistingRole['label'];

// Maintain the current display order and stored labels until a database-backed migration.
export const WORKER_ONBOARDING_ROLES = PROFESSIONAL_ROLES
  .filter((role): role is ExistingRole => role.availability === 'existing')
  .map(role => role.label);
const POST_SHIFT_ROLE_IDS = ['cna', 'dsp', 'lpn', 'rn', 'medication_aide', 'behavioral_health_tech'] as const satisfies readonly ExistingRole['id'][];
export type PostShiftRoleId = typeof POST_SHIFT_ROLE_IDS[number];
export type PostShiftRoleLabel = Extract<ExistingRole, { id: PostShiftRoleId }>['label'];
export const PROVIDER_SHIFT_ROLES: readonly PostShiftRoleLabel[] = POST_SHIFT_ROLE_IDS.map(id => {
  const role = PROFESSIONAL_ROLES.find(r => r.id === id);
  if (!role || role.availability !== 'existing') throw new Error('Invalid existing shift role');
  return role.label as PostShiftRoleLabel;
});

export function getProfessionalRole(id: string): ProfessionalRole | undefined {
  return PROFESSIONAL_ROLES.find(role => role.id === id);
}

export function getRoleByLegacyLabel(label: string): ExistingRole | undefined {
  return PROFESSIONAL_ROLES.find((role): role is ExistingRole =>
    role.availability === 'existing' && role.label === label);
}

export function isExistingShiftRole(label: string): label is PostShiftRoleLabel {
  return PROVIDER_SHIFT_ROLES.some(role => role === label);
}

// Engagement models describe the contract, not the professional's clinical scope.
export const ENGAGEMENT_MODELS = [
  { id: 'per_diem', label: 'Per diem / PRN', workflow: 'shift', availability: 'existing' },
  { id: 'block_booking', label: 'Block booking', workflow: 'assignment', availability: 'planned' },
  { id: 'local_contract', label: 'Local contract', workflow: 'assignment', availability: 'planned' },
  { id: 'travel_contract', label: 'Travel contract', workflow: 'assignment', availability: 'planned' },
  { id: 'locum_tenens', label: 'Locum tenens', workflow: 'assignment', availability: 'planned' },
  { id: 'interim_leadership', label: 'Interim leadership', workflow: 'assignment', availability: 'planned' },
  { id: 'direct_hire', label: 'Direct hire', workflow: 'placement', availability: 'planned' },
  { id: 'temp_to_perm', label: 'Temp-to-perm / locum-to-perm', workflow: 'placement', availability: 'planned' },
] as const;
export type EngagementModelId = typeof ENGAGEMENT_MODELS[number]['id'];

export const CLINICAL_SPECIALTIES = [
  { id: 'fnp', label: 'Family nurse practitioner', roleId: 'np' },
  { id: 'pmhnp', label: 'Psychiatric mental health NP', roleId: 'np' },
  { id: 'agpcnp', label: 'Adult-gerontology primary care NP', roleId: 'np' },
  { id: 'agacnp', label: 'Adult-gerontology acute care NP', roleId: 'np' },
  { id: 'pnp_primary', label: 'Pediatric primary care NP', roleId: 'np' },
  { id: 'pnp_acute', label: 'Pediatric acute care NP', roleId: 'np' },
  { id: 'nnp', label: 'Neonatal NP', roleId: 'np' },
  { id: 'whnp', label: "Women's health NP", roleId: 'np' },
] as const satisfies readonly { id: string; label: string; roleId: ProfessionalRoleId }[];
export type ClinicalSpecialtyId = typeof CLINICAL_SPECIALTIES[number]['id'];

export function getClinicalSpecialties(roleId: ProfessionalRoleId) {
  return CLINICAL_SPECIALTIES.filter(specialty => specialty.roleId === roleId);
}

export const CARE_SETTINGS = [
  'skilled_nursing', 'assisted_living', 'residential_care', 'home_health',
  'primary_care', 'urgent_care', 'hospital', 'behavioral_health',
  'rehabilitation', 'occupational_health', 'school', 'correctional',
] as const;
export type WorkforceCareSettingId = typeof CARE_SETTINGS[number];
export const DELIVERY_MODELS = ['on_site', 'remote', 'hybrid'] as const;
export type DeliveryModelId = typeof DELIVERY_MODELS[number];

/** Descriptive only; server-side clinical eligibility and authorization are separate. */
export type OpportunityClassification = {
  professionalRoleId: ProfessionalRoleId;
  clinicalSpecialtyId?: ClinicalSpecialtyId;
  engagementModelId: EngagementModelId;
  careSettingId: WorkforceCareSettingId;
  deliveryModelId: DeliveryModelId;
};
