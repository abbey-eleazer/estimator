import { COMPANY_ID, db, type CompanyProfileRecord } from "@/data/db";
import { toCompanyProfile } from "./companyProfile";

export async function loadCompanyProfile(): Promise<CompanyProfileRecord> {
  const record = await db.company.get(COMPANY_ID);
  return toCompanyProfile(record);
}

export async function saveCompanyProfile(
  profile: CompanyProfileRecord,
): Promise<void> {
  await db.company.put({ ...profile, id: COMPANY_ID });
}
