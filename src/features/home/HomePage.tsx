import { Building2 } from "lucide-react";

import { CompanyMark } from "@/components/CompanyMark";
import { useCompanyProfile } from "@/features/company/useCompanyProfile";
import { QuickActionLink } from "./QuickActionLink";

const TODAY_LABEL = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());

/**
 * Phase 1A Home: company bar plus the quick actions that exist so far.
 * New estimate joins the grid in Phase 1C, with its form.
 */
export default function HomePage() {
  const { profile } = useCompanyProfile();
  const companyName = profile.name.trim() || "Painter estimates";

  return (
    <div>
      <header className="flex items-center justify-center gap-3 py-4 bg-gray-50">
        <CompanyMark profile={profile} />
        <div className="min-w-0">
          <h1 className="m-0 text-[15px] leading-tight font-extrabold tracking-normal wrap-break-word">
            {companyName}
          </h1>
          <p className="text-[0.85rem] text-mute">{TODAY_LABEL}</p>
        </div>
      </header>

      <h2>Quick actions</h2>
      <nav aria-label="Quick actions" className="grid grid-cols-2 gap-2.5">
        <QuickActionLink
          to="/company-details"
          label="Company details"
          icon={<Building2 size={24} aria-hidden="true" />}
          className="bg-action-company"
        />
      </nav>
    </div>
  );
}
