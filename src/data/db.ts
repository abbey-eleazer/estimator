import Dexie, { type EntityTable } from "dexie";

/** The single company profile row. Stored under the fixed key "company". */
export interface CompanyProfileRecord {
  id: "company";
  name: string;
  phone: string;
  address: string;
  contact: string;
  momoNumber: string;
  momoAccountName: string;
  /** Logo as a compressed data URL, or "" when there is no logo. */
  logo: string;
  /** Maximum logo height in px on an estimate, 32 to 120. */
  logoSize: number;
}

export const COMPANY_ID = "company" as const;

const database = new Dexie("painter_estimates") as Dexie & {
  company: EntityTable<CompanyProfileRecord, "id">;
};

database.version(1).stores({
  company: "id",
});

export const db = database;
