import { useEffect, useState } from "react";

import type { CompanyProfileRecord } from "@/data/db";
import { EMPTY_COMPANY_PROFILE } from "./companyProfile";
import { loadCompanyProfile } from "./companyProfileStore";

interface CompanyProfileState {
  profile: CompanyProfileRecord;
  isLoading: boolean;
  hasLoadError: boolean;
}

/** Reads the company profile from IndexedDB once on mount. */
export function useCompanyProfile(): CompanyProfileState {
  const [state, setState] = useState<CompanyProfileState>({
    profile: EMPTY_COMPANY_PROFILE,
    isLoading: true,
    hasLoadError: false,
  });

  useEffect(() => {
    let isActive = true;

    loadCompanyProfile()
      .then((profile) => {
        if (!isActive) return;
        setState({ profile, isLoading: false, hasLoadError: false });
      })
      .catch(() => {
        if (!isActive) return;
        setState({
          profile: EMPTY_COMPANY_PROFILE,
          isLoading: false,
          hasLoadError: true,
        });
      });

    return () => {
      isActive = false;
    };
  }, []);

  return state;
}
