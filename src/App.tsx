import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { useUIStore } from "@/store/ui";
import { TopLoadingBar } from "@/components/shared/TopLoadingBar";

// Pages
import LoginPage from "@/pages/Login";
import DashboardPage from "@/pages/Dashboard";
import CompaniesPage from "@/pages/Companies";
import CompanyDetailPage from "@/pages/CompanyDetail";
import CompanyBillingPage from "@/pages/CompanyBilling";
import UsersPage from "@/pages/Users";
import AuditPage from "@/pages/Audit";
import SettingsPage from "@/pages/Settings";

// Layout
import AppLayout from "@/components/layout/AppLayout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Simulação de autenticação
const isAuthenticated = () => {
  return localStorage.getItem("auth-token") === "demo-authenticated";
};

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function App() {
  const setTheme = useUIStore((state) => state.setTheme);

  useEffect(() => {
    // Inicializar tema do sistema
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setTheme(prefersDark ? "dark" : "light");
  }, [setTheme]);

  return (
    <QueryClientProvider client={queryClient}>
      <TopLoadingBar />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="companies" element={<CompaniesPage />} />
            <Route path="companies/:id" element={<CompanyDetailPage />} />
            <Route
              path="companies/:id/billing"
              element={<CompanyBillingPage />}
            />
            <Route path="users" element={<UsersPage />} />
            <Route path="audit" element={<AuditPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
