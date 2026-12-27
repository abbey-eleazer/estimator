import { Route, Routes } from "react-router-dom";

import { BottomNav } from "@/components/BottomNav";
import CompanyDetailsPage from "@/features/company/CompanyDetailsPage";
import EstimatesPage from "@/features/estimates/EstimatesPage";
import HomePage from "@/features/home/HomePage";
import NotFoundPage from "@/features/NotFoundPage";
import SitesPage from "@/features/sites/SitesPage";
import TeamPage from "@/features/team/TeamPage";

function App() {
  return (
    <>
      <main className="mx-auto w-full max-w-[460px] px-4 pb-[104px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/estimates" element={<EstimatesPage />} />
          <Route path="/sites" element={<SitesPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/company-details" element={<CompanyDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <BottomNav />
    </>
  );
}

export default App;
