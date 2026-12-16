
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import AppLayout from "./components/AppLayout";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

import ProductoresPage from "./pages/ProductoresPage";
import ProductorDetallePage from "./pages/ProductorDetallePage";

import ParcelasPage from "./pages/ParcelasPage";
import ParcelaDetallePage from "./pages/ParcelaDetallePage";

import CultivosPage from "./pages/CultivosPage";

import MonitoreoPage from "./pages/MonitoreoPage";
import DiagnosticoPage from "./pages/DiagnosticoPage";

import AgriBestIAPage from "./pages/AgriBestIAPage";
import AplicacionesPage from "./pages/AplicacionesPage";

import RecomendacionesPage from "./pages/RecomendacionesPage";
import AlertasPage from "./pages/AlertasPage";

import BitacoraPage from "./pages/BitacoraPage";
import ReportesPage from "./pages/ReportesPage";

import ConfiguracionPage from "./pages/ConfiguracionPage";

/* Protege las páginas internas */
function RutaProtegida() {
  const { rol } = useAuth();

  if (!rol) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

/* Evita mostrar el login si ya hay una sesión activa */
function LoginProtegido() {
  const { rol } = useAuth();

  if (rol) {
    return <Navigate to="/ingeniero" replace />;
  }

  return <LoginPage />;
}

function RutasApp() {
  return (
    <Routes>
      {/* Página inicial: siempre pasa por el login */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Inicio de sesión */}
      <Route
        path="/login"
        element={<LoginProtegido />}
      />

      {/* Todas las páginas internas requieren sesión */}
      <Route element={<RutaProtegida />}>
        <Route path="/" element={<AppLayout />}>
          <Route
            index
            element={<Navigate to="/ingeniero" replace />}
          />

          <Route
            path="ingeniero"
            element={<DashboardPage />}
          />

          <Route
            path="ingeniero/productores"
            element={<ProductoresPage />}
          />

          <Route
            path="ingeniero/productores/:id"
            element={<ProductorDetallePage />}
          />

          <Route
            path="ingeniero/parcelas"
            element={<ParcelasPage />}
          />

          <Route
            path="ingeniero/parcelas/:id"
            element={<ParcelaDetallePage />}
          />

          <Route
            path="ingeniero/cultivos"
            element={<CultivosPage />}
          />

          <Route
            path="ingeniero/monitoreo"
            element={<MonitoreoPage />}
          />

          <Route
            path="ingeniero/diagnostico"
            element={<DiagnosticoPage />}
          />

          <Route
            path="ingeniero/ia"
            element={<AgriBestIAPage />}
          />

          <Route
            path="ingeniero/aplicaciones"
            element={<AplicacionesPage />}
          />

          <Route
            path="ingeniero/recomendaciones"
            element={<RecomendacionesPage />}
          />

          <Route
            path="ingeniero/alertas"
            element={<AlertasPage />}
          />

          <Route
            path="ingeniero/bitacora"
            element={<BitacoraPage />}
          />

          <Route
            path="ingeniero/reportes"
            element={<ReportesPage />}
          />

          <Route
            path="ingeniero/configuracion"
            element={<ConfiguracionPage />}
          />
        </Route>
      </Route>

      {/* Cualquier dirección desconocida vuelve al login */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RutasApp />
      </AuthProvider>
    </BrowserRouter>
  );
}
