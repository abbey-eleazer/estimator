import type { CompanyProfileRecord } from "@/data/db";
import { companyInitial } from "@/features/company/companyProfile";
import { cn } from "@/lib/utils";

interface CompanyMarkProps {
  profile: CompanyProfileRecord;
  className?: string;
}

/** The 44 px company badge: the logo when there is one, else the first letter. */
export function CompanyMark({ profile, className }: CompanyMarkProps) {
  return (
    <span
      className={cn(
        "grid size-14 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-navy font-extrabold text-white",
        className
      )}
    >
      {profile.logo ? (
        <img
          src={profile.logo}
          alt={`${profile.name || "Company"} logo`}
          className="size-full bg-white object-contain"
        />
      ) : (
        companyInitial(profile.name)
      )}
    </span>
  );
}
