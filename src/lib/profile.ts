/**
 * Client-safe shape of the signed-in customer's profile, as rendered by the
 * user panel. Kept free of server-only imports so client components can
 * import the type.
 */
export interface ProfileRecord {
  id: string;
  name: string;
  /** Business name (نام مجموعه); shown to other customers instead of `name` when set. */
  companyName: string | null;
  phone: string;
  email: string | null;
  image: string | null;
  bio: string | null;
  nationalCode: string | null;
  address: string | null;
  postalCode: string | null;
  tel: string | null;
  /** Optional location; customers filter ads by the seller's province / city. */
  provinceId: number | null;
  cityId: number | null;
  provinceName: string | null;
  cityName: string | null;
  /** ISO timestamp */
  createdAt: string;
  /** ISO timestamp */
  updatedAt: string;
}

/** Ad counters shown on the profile hero. */
export interface ProfileAdStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

/**
 * The legacy database default for `national_code` is the literal "1"; treat
 * anything that is not a full 10-digit code as "not provided".
 */
export function displayNationalCode(value: string | null | undefined): string | null {
  if (!value) return null;
  return /^\d{10}$/.test(value) ? value : null;
}

/** Fields that count towards the "profile completion" ring. */
export const PROFILE_COMPLETION_FIELDS: { key: keyof ProfileRecord; label: string }[] = [
  { key: "image", label: "تصویر پروفایل" },
  { key: "companyName", label: "نام مجموعه" },
  { key: "email", label: "ایمیل" },
  { key: "nationalCode", label: "کد ملی" },
  { key: "tel", label: "تلفن ثابت" },
  { key: "provinceName", label: "استان و شهر" },
  { key: "address", label: "آدرس" },
  { key: "postalCode", label: "کد پستی" },
  { key: "bio", label: "درباره من" },
];

export function profileCompletion(profile: ProfileRecord): { percent: number; missing: string[] } {
  const missing: string[] = [];
  for (const field of PROFILE_COMPLETION_FIELDS) {
    const raw = profile[field.key];
    const value = field.key === "nationalCode" ? displayNationalCode(raw as string | null) : raw;
    if (!value || (typeof value === "string" && value.trim().length === 0)) missing.push(field.label);
  }
  // Name and phone are always present; they anchor the baseline.
  const filled = PROFILE_COMPLETION_FIELDS.length - missing.length + 2;
  const total = PROFILE_COMPLETION_FIELDS.length + 2;
  return { percent: Math.round((filled / total) * 100), missing };
}

/* ───────────────────────── password ───────────────────────── */

/** Minimum password length (administrator accounts; customers sign in with OTP). */
export const PASSWORD_MIN_LENGTH = 6;
