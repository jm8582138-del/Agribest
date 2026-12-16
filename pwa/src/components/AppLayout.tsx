import { useState, type ReactNode } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

function Icon({
  children,
  size = 20,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <span
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );
}

const menu = [
  { label: "Panel", path: "/ingeniero", icon: "⌂" },
  { label: "Productores", path: "/ingeniero/productores", icon: "♙" },
  { label: "Parcelas", path: "/ingeniero/parcelas", icon: "⌗" },
  { label: "Cultivos", path: "/ingeniero/cultivos", icon: "❧" },
  { label: "Monitoreo", path: "/ingeniero/monitoreo", icon: "◉" },
  { label: "Diagnóstico", path: "/ingeniero/diagnostico", icon: "⌁" },
  { label: "AgriBest IA", path: "/ingeniero/ia", icon: "✦" },
  { label: "Aplicaciones", path: "/ingeniero/aplicaciones", icon: "⚗" },
  {
    label: "Recomendaciones",
    path: "/ingeniero/recomendaciones",
    icon: "✓",
  },
  { label: "Alertas", path: "/ingeniero/alertas", icon: "♢", badge: 3 },
  { label: "Bitácora", path: "/ingeniero/bitacora", icon: "◷" },
  { label: "Reportes", path: "/ingeniero/reportes", icon: "▤" },
];

export default function AppLayout() {
  const location = useLocation();
  const [busqueda, setBusqueda] = useState("");
  const [mostrarIA, setMostrarIA] = useState(false);

  const activa = (path: string) => {
    if (path === "/ingeniero") {
      return location.pathname === "/ingeniero";
    }

    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#061b15] text-white">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}
      <aside className="fixed inset-y-0 left-0 z-[1000] hidden w-[245px] border-r border-emerald-950/80 bg-[#06251b] lg:flex lg:flex-col">
        {/* LOGO */}
        <div className="flex h-[88px] items-center gap-3 border-b border-white/[0.06] px-6">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-700 shadow-lg shadow-emerald-950/40">
            <span className="text-xl">🌿</span>

            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#06251b] bg-emerald-300" />
          </div>

          <div>
            <p className="text-xl font-black tracking-tight">
              AgriBest
            </p>

            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300/50">
              Gestión Agrícola Inteligente
            </p>
          </div>
        </div>

        {/* MENÚ */}
        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p className="mb-3 px-3 text-[9px] font-black uppercase tracking-[0.2em] text-white/25">
            Operación
          </p>

          <div className="space-y-1">
            {menu.map((item) => {
              const activo = activa(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                    activo
                      ? "bg-gradient-to-r from-emerald-600/70 to-emerald-500/30 text-white shadow-lg shadow-emerald-950/20"
                      : "text-white/50 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {activo && (
                    <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-emerald-300" />
                  )}

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-lg ${
                      activo
                        ? "bg-white/10 text-emerald-200"
                        : "bg-white/[0.025] text-white/40 group-hover:text-emerald-300"
                    }`}
                  >
                    <Icon size={18}>{item.icon}</Icon>
                  </span>

                  <span className="flex-1 text-[12px] font-bold">
                    {item.label}
                  </span>

                  {item.badge && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[9px] font-black text-white">
                      {item.badge}
                    </span>
                  )}

                  {item.label === "AgriBest IA" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  )}
                </NavLink>
              );
            })}
          </div>

          <div className="my-5 border-t border-white/[0.06]" />

          <p className="mb-3 px-3 text-[9px] font-black uppercase tracking-[0.2em] text-white/25">
            Sistema
          </p>

          <NavLink
            to="/ingeniero/configuracion"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 transition ${
              activa("/ingeniero/configuracion")
                ? "bg-white/[0.08] text-white"
                : "text-white/45 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.025]">
              ⚙
            </span>

            <span className="text-[12px] font-bold">
              Configuración
            </span>
          </NavLink>
        </nav>

        {/* CARD INFERIOR */}
        <div className="p-4">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/60 to-green-950/80 p-4">
            <div className="absolute -right-8 -bottom-8 text-7xl opacity-10">
              🌱
            </div>

            <p className="relative text-sm font-black">
              Campo con más precisión
            </p>

            <p className="relative mt-1 text-[10px] leading-4 text-white/40">
              Datos que impulsan mejores decisiones agrícolas.
            </p>

            <button
              onClick={() => setMostrarIA(true)}
              className="relative mt-4 flex w-full items-center justify-between rounded-xl bg-emerald-400/10 px-3 py-2.5 text-[10px] font-black text-emerald-300 transition hover:bg-emerald-400/20"
            >
              Abrir asistente
              <span>→</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =====================================================
          CONTENIDO
      ====================================================== */}
      <div className="lg:ml-[245px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-[900] border-b border-white/[0.07] bg-[#061b15]/95 backdrop-blur-xl">
          <div className="flex h-[76px] items-center gap-4 px-5 lg:px-8">
            {/* Logo móvil */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 lg:hidden">
              🌿
            </div>

            {/* BUSCADOR */}
            <div className="relative max-w-xl flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/30">
                ⌕
              </span>

              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar parcelas, productores, cultivos..."
                className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.045] py-3 pl-11 pr-4 text-xs font-medium text-white outline-none placeholder:text-white/25 transition focus:border-emerald-400/40 focus:bg-white/[0.07]"
              />
            </div>

            <div className="ml-auto flex items-center gap-2">
              {/* ESTADO */}
              <div className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-2 md:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />

                <span className="text-[9px] font-bold text-white/45">
                  Sistema operativo
                </span>
              </div>

              {/* ALERTAS */}
              <NavLink
                to="/ingeniero/alertas"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-lg text-white/60 transition hover:bg-white/[0.08] hover:text-white"
              >
                ♧

                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[8px] font-black">
                  3
                </span>
              </NavLink>

              {/* IA */}
              <button
                onClick={() => setMostrarIA(!mostrarIA)}
                className={`flex h-10 items-center gap-2 rounded-xl px-3 text-[10px] font-black transition ${
                  mostrarIA
                    ? "bg-emerald-500 text-[#062118]"
                    : "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20"
                }`}
              >
                <span>✦</span>
                <span className="hidden sm:inline">
                  AgriBest IA
                </span>
              </button>

              {/* USUARIO */}
              <div className="ml-1 hidden items-center gap-3 border-l border-white/[0.08] pl-4 sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-200 to-emerald-500 text-xs font-black text-[#073021]">
                  DL
                </div>

                <div className="hidden xl:block">
                  <p className="text-[11px] font-black">
                    Ing. Daniel López
                  </p>

                  <p className="text-[9px] text-white/35">
                    Ingeniero Agrónomo
                  </p>
                </div>

                <span className="text-white/30">
                  ⌄
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENIDO DE CADA PÁGINA */}
        <main className="min-h-[calc(100vh-76px)]">
          <Outlet />
        </main>
      </div>

      {/* =====================================================
          PANEL IA — SOLO COMO HERRAMIENTA
      ====================================================== */}
      {mostrarIA && (
        <div className="fixed right-5 top-[95px] z-[1200] w-[360px] overflow-hidden rounded-3xl border border-emerald-400/15 bg-[#0a291f] shadow-2xl shadow-black/40">
          <div className="border-b border-white/[0.07] bg-gradient-to-br from-[#0d3827] to-[#0a291f] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl text-emerald-300">
                ✦
              </div>

              <div className="flex-1">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/60">
                  Herramienta de apoyo
                </p>

                <h2 className="text-lg font-black">
                  AgriBest IA
                </h2>
              </div>

              <button
                onClick={() => setMostrarIA(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
              <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
                Unidad seleccionada
              </p>

              <div className="mt-2 flex items-center justify-between">
                <div>
                  <p className="text-sm font-black">
                    El Rosario
                  </p>

                  <p className="text-[10px] text-white/35">
                    Maíz · V6 · 18.6 ha
                  </p>
                </div>

                <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[8px] font-black text-emerald-300">
                  ESTABLE
                </span>
              </div>
            </div>

            <p className="mb-2 mt-5 text-[9px] font-black uppercase tracking-wider text-white/30">
              Consultas rápidas
            </p>

            <div className="grid grid-cols-2 gap-2">
              {[
                "Salud del cultivo",
                "Necesidad de riego",
                "Riesgos actuales",
                "Qué revisar hoy",
              ].map((item) => (
                <button
                  key={item}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-3 text-left text-[9px] font-bold text-white/55 transition hover:border-emerald-400/20 hover:bg-emerald-400/[0.06] hover:text-emerald-300"
                >
                  {item}
                </button>
              ))}
            </div>

            <NavLink
              to="/ingeniero/diagnostico"
              onClick={() => setMostrarIA(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400"
            >
              Abrir diagnóstico
              <span>→</span>
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
}