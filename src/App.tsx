import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { AdminGuard } from "./components/AdminGuard";
import { MainLayout } from "./layouts/MainLayout";
import { AboutPage } from "./pages/AboutPage";
import { AdminDashboardModernPage } from "./pages/AdminDashboardModernPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AgencyPage } from "./pages/AgencyPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ExperiencesPage } from "./pages/ExperiencesPage";
import { HomePage } from "./pages/HomePage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";

function AnimatedRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/agencia" element={<AgencyPage />} />
          <Route path="/experiencias" element={<ExperiencesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/servicios/:id" element={<ServiceDetailPage />} />
          <Route path="/adminpanel/login" element={<AdminLoginPage />} />
          <Route
            path="/adminpanel"
            element={
              <AdminGuard>
                <AdminDashboardModernPage />
              </AdminGuard>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return <AnimatedRouter />;
}
