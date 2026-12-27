import { Route, Routes } from "react-router-dom";

import CompanyDetailsPage from "@/features/company/CompanyDetailsPage";
import HomePage from "@/features/home/HomePage";
import NotFoundPage from "@/features/NotFoundPage";

function App() {
  return (
    <main className="mx-auto w-full max-w-[460px] px-4 pb-[104px]">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/company-details" element={<CompanyDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default App;
