import { COMPANY_ID, type CompanyProfileRecord } from "@/data/db";

export const EMPTY_COMPANY_PROFILE: CompanyProfileRecord = {
  id: COMPANY_ID,
  name: "",
  phone: "",
  address: "",
  contact: "",
  momoNumber: "",
  momoAccountName: "",
  logo: "",
  logoSize: 56,
};

export const LOGO_SIZE_LIMITS = { min: 32, max: 120, default: 56 } as const;

/** Largest side of a stored logo image, in px (spec FR-1.3: max 512 px). */
export const LOGO_MAX_SIDE_PX = 512;

/** Turns whatever is in IndexedDB into a complete profile record. */
export function toCompanyProfile(
  record: CompanyProfileRecord | undefined,
): CompanyProfileRecord {
  if (!record) return EMPTY_COMPANY_PROFILE;
  return { ...EMPTY_COMPANY_PROFILE, ...record };
}

/** First letter used on the company mark when there is no logo. */
export function companyInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : "P";
}

export interface CompanyProfileErrors {
  name?: string;
  phone?: string;
}

/** Name and phone are required (spec FR-1.2); everything else is optional. */
export function validateCompanyProfile(
  profile: CompanyProfileRecord,
): CompanyProfileErrors {
  const errors: CompanyProfileErrors = {};
  if (!profile.name.trim()) {
    errors.name = "Enter the company or painter name.";
  }
  if (!profile.phone.trim()) {
    errors.phone = "Enter a phone number.";
  }
  return errors;
}

/** Drops leading and trailing spaces from every text field before saving. */
export function trimCompanyProfile(
  profile: CompanyProfileRecord,
): CompanyProfileRecord {
  return {
    ...profile,
    name: profile.name.trim(),
    phone: profile.phone.trim(),
    address: profile.address.trim(),
    contact: profile.contact.trim(),
    momoNumber: profile.momoNumber.trim(),
    momoAccountName: profile.momoAccountName.trim(),
  };
}
