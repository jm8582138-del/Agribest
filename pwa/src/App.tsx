import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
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

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* LOGIN */}
          <Route
            path="/login"
            element={<LoginPage />}
          />

          {/* APLICACIÓN PRINCIPAL */}
          <Route
            path="/"
            element={<AppLayout />}
          >
            {/* REDIRECCIÓN INICIAL */}
            <Route
              index
              element={
                <Navigate
                  to="/ingeniero"
                  replace
                />
              }
            />

            {/* PANEL */}
            <Route
              path="ingeniero"
              element={<DashboardPage />}
            />

            {/* PRODUCTORES */}
            <Route
              path="ingeniero/productores"
              element={<ProductoresPage />}
            />

            <Route
              path="ingeniero/productores/:id"
              element={<ProductorDetallePage />}
            />

            {/* PARCELAS */}
            <Route
              path="ingeniero/parcelas"
              element={<ParcelasPage />}
            />

            <Route
              path="ingeniero/parcelas/:id"
              element={<ParcelaDetallePage />}
            />

            {/* CULTIVOS */}
            <Route
              path="ingeniero/cultivos"
              element={<CultivosPage />}
            />

            {/* MONITOREO */}
            <Route
              path="ingeniero/monitoreo"
              element={<MonitoreoPage />}
            />

            {/* DIAGNÓSTICO */}
            <Route
              path="ingeniero/diagnostico"
              element={<DiagnosticoPage />}
            />

            {/* AGRIBEST IA */}
            <Route
              path="ingeniero/ia"
              element={<AgriBestIAPage />}
            />

            {/* APLICACIONES */}
            <Route
              path="ingeniero/aplicaciones"
              element={<AplicacionesPage />}
            />

            {/* RECOMENDACIONES */}
            <Route
              path="ingeniero/recomendaciones"
              element={<RecomendacionesPage />}
            />

            {/* ALERTAS */}
            <Route
              path="ingeniero/alertas"
              element={<AlertasPage />}
            />

            {/* BITÁCORA */}
            <Route
              path="ingeniero/bitacora"
              element={<BitacoraPage />}
            />

            {/* REPORTES */}
            <Route
              path="ingeniero/reportes"
              element={<ReportesPage />}
            />

            {/* CONFIGURACIÓN */}
            <Route
              path="ingeniero/configuracion"
              element={<ConfiguracionPage />}
            />
          </Route>

          {/* CUALQUIER RUTA DESCONOCIDA */}
          <Route
            path="*"
            element={
              <Navigate
                to="/ingeniero"
                replace
              />
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}