import { useEffect, useState, type ReactNode } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../api";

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

type MenuItem = {
  label: string;
  path: string;
  icon: string;
  badge?: number;
};

const menu: MenuItem[] = [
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
  { label: "Alertas", path: "/ingeniero/alertas", icon: "♢" },
  { label: "Bitácora", path: "/ingeniero/bitacora", icon: "◷" },
  { label: "Reportes", path: "/ingeniero/reportes", icon: "▤" },
];

const configuracion: MenuItem = {
  label: "Configuración",
  path: "/ingeniero/configuracion",
  icon: "⚙",
};

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");
  const [mostrarIA, setMostrarIA] = useState(false);
  const [mostrarPerfil, setMostrarPerfil] = useState(false);
  const [mostrarMenuMovil, setMostrarMenuMovil] = useState(false);
  const [mostrarResultados, setMostrarResultados] = useState(false);

  const { nombre, rol, usuario, logout } = useAuth();

  const nombreUsuario = nombre || usuario?.name || "Usuario";

  const rolUsuario =
    rol === "agronomo"
      ? "Ingeniero agrónomo"
      : rol === "agricultor"
        ? "Productor"
        : "Usuario de AgriBest";

  const iniciales = nombreUsuario
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");

  const activa = (path: string) => {
    if (path === "/ingeniero") {
      return location.pathname === "/ingeniero";
    }

    return location.pathname.startsWith(path);
  };

  const cerrarSesion = () => {
    logout();
    setMostrarPerfil(false);
    setMostrarMenuMovil(false);
    navigate("/login", { replace: true });
  };

  // Número real de alertas abiertas (se actualiza al cambiar de página)
  const [alertasAbiertas, setAlertasAbiertas] = useState(0);

  useEffect(() => {
    let cancelado = false;

    apiFetch("alerts")
      .then((r) => (r.ok ? r.json() : []))
      .then((lista: { status: string }[]) => {
        if (!cancelado) {
          setAlertasAbiertas(lista.filter((a) => a.status !== "resolved").length);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelado = true;
    };
  }, [location.pathname]);

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setMostrarMenuMovil(false);
    setMostrarResultados(false);
    setBusqueda("");
  }, [location.pathname]);

  // Evita que el menú quede abierto al volver a escritorio
  useEffect(() => {
    const revisarPantalla = () => {
      if (window.innerWidth >= 1280) {
        setMostrarMenuMovil(false);
      }
    };

    window.addEventListener("resize", revisarPantalla);

    return () => {
      window.removeEventListener("resize", revisarPantalla);
    };
  }, []);

  // Búsqueda de navegación por secciones
  const elementosBusqueda: MenuItem[] = [
    ...menu,
    configuracion,
  ];

  const resultadosBusqueda = elementosBusqueda.filter((item) =>
    item.label.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  const seleccionarResultado = (path: string) => {
    navigate(path);
    setBusqueda("");
    setMostrarResultados(false);
  };

  const manejarBusqueda = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (resultadosBusqueda.length > 0) {
      seleccionarResultado(resultadosBusqueda[0].path);
    } else {
      setMostrarResultados(true);
    }
  };

  const contenidoMenu = (
    <>
      <div className="flex h-[88px] shrink-0 items-center gap-3 border-b border-white/[0.06] px-6">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-700 shadow-lg shadow-emerald-950/40">
          <span className="text-xl">🌿</span>
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#06251b] bg-emerald-300" />
        </div>

        <div>
          <p className="text-xl font-black tracking-tight">AgriBest</p>
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300/50">
            Gestión Agrícola Inteligente
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMostrarMenuMovil(false)}
          aria-label="Cerrar menú"
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg text-xl text-white/60 hover:bg-white/10 xl:hidden"
        >
          ×
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">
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
                onClick={() => setMostrarMenuMovil(false)}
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

                {item.label === "Alertas" && alertasAbiertas > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[9px] font-black text-white">
                    {alertasAbiertas}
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
          to={configuracion.path}
          onClick={() => setMostrarMenuMovil(false)}
          className={`flex items-center gap-3 rounded-xl px-3 py-3 transition ${
            activa(configuracion.path)
              ? "bg-white/[0.08] text-white"
              : "text-white/45 hover:bg-white/[0.04] hover:text-white"
          }`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.025]">
            {configuracion.icon}
          </span>

          <span className="text-[12px] font-bold">
            Configuración
          </span>
        </NavLink>
      </nav>

      <div className="shrink-0 p-4">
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
            type="button"
            onClick={() => {
              setMostrarIA(true);
              setMostrarMenuMovil(false);
            }}
            className="relative mt-4 flex w-full items-center justify-between rounded-xl bg-emerald-400/10 px-3 py-2.5 text-[10px] font-black text-emerald-300 transition hover:bg-emerald-400/20"
          >
            Abrir asistente <span>→</span>
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#061b15] text-white">
      {/* MENÚ LATERAL DE ESCRITORIO */}
      <aside className="fixed inset-y-0 left-0 z-[1000] hidden w-[245px] flex-col border-r border-emerald-950/80 bg-[#06251b] xl:flex">
        {contenidoMenu}
      </aside>

      {/* MENÚ LATERAL DE TABLET Y CELULAR */}
      {mostrarMenuMovil && (
        <div className="fixed inset-0 z-[1500] xl:hidden">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMostrarMenuMovil(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <aside className="absolute inset-y-0 left-0 flex w-[min(290px,85vw)] flex-col border-r border-emerald-400/10 bg-[#06251b] shadow-2xl shadow-black/50">
            {contenidoMenu}
          </aside>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <div className="min-h-screen xl:ml-[245px]">
        <header className="sticky top-0 z-[900] border-b border-white/[0.07] bg-[#061b15]/95 backdrop-blur-xl">
          <div className="flex min-h-[76px] items-center gap-2 px-3 sm:gap-4 sm:px-5 lg:px-8">
            {/* BOTÓN MENÚ MÓVIL */}
            <button
              type="button"
              onClick={() => setMostrarMenuMovil(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={mostrarMenuMovil}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-xl text-emerald-300 transition hover:bg-emerald-500/20 xl:hidden"
            >
              ☰
            </button>

            {/* LOGO EN TABLET Y CELULAR */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 xl:hidden">
              🌿
            </div>

            {/* BUSCADOR */}
            <div className="relative min-w-0 max-w-xl flex-1">
              <form onSubmit={manejarBusqueda}>
                <button
                  type="submit"
                  aria-label="Buscar"
                  title="Buscar"
                  className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-xl text-white/40 transition hover:bg-emerald-400/10 hover:text-emerald-300 sm:left-3"
                >
                  ⌕
                </button>

                <input
                  type="search"
                  value={busqueda}
                  onChange={(e) => {
                    setBusqueda(e.target.value);
                    setMostrarResultados(true);
                  }}
                  onFocus={() => {
                    if (busqueda.trim()) {
                      setMostrarResultados(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setMostrarResultados(false);
                    }
                  }}
                  placeholder="Buscar..."
                  aria-label="Buscar secciones de AgriBest"
                  aria-expanded={mostrarResultados && Boolean(busqueda.trim())}
                  aria-controls="agribest-resultados-busqueda"
                  className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.045] py-3 pl-11 pr-3 text-xs font-medium text-white outline-none placeholder:text-white/25 transition focus:border-emerald-400/40 focus:bg-white/[0.07] sm:pl-14 sm:pr-4"
                />
              </form>

              {mostrarResultados && busqueda.trim() && (
                <div
                  id="agribest-resultados-busqueda"
                  className="absolute left-0 right-0 top-full z-[1400] mt-2 max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-[#0a291f] p-2 shadow-2xl"
                >
                  {resultadosBusqueda.length > 0 ? (
                    <>
                      <p className="px-3 py-2 text-[9px] font-black uppercase tracking-wider text-white/35">
                        Secciones encontradas
                      </p>

                      {resultadosBusqueda.map((item) => (
                        <button
                          key={item.path}
                          type="button"
                          onClick={() => seleccionarResultado(item.path)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-bold text-white/75 transition hover:bg-emerald-400/10 hover:text-emerald-300"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-lg">
                            {item.icon}
                          </span>

                          {item.label}

                          <span className="ml-auto text-white/30">→</span>
                        </button>
                      ))}
                    </>
                  ) : (
                    <p className="px-3 py-4 text-xs text-white/50">
                      No se encontraron secciones con ese nombre.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <div className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-2 md:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />

                <span className="text-[9px] font-bold text-white/45">
                  Sistema operativo
                </span>
              </div>

              <NavLink
                to="/ingeniero/alertas"
                aria-label="Ver alertas"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-lg text-white/60 transition hover:bg-white/[0.08] hover:text-white sm:h-10 sm:w-10"
              >
                ♧

                {alertasAbiertas > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[8px] font-black">
                    {alertasAbiertas}
                  </span>
                )}
              </NavLink>

              <button
                type="button"
                onClick={() => setMostrarIA(!mostrarIA)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black transition sm:h-10 sm:w-auto sm:gap-2 sm:px-3 sm:text-[10px] ${
                  mostrarIA
                    ? "bg-emerald-500 text-[#062118]"
                    : "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20"
                }`}
              >
                <span>✦</span>
                <span className="hidden sm:inline">AgriBest IA</span>
              </button>

              {/* PERFIL */}
              <div className="relative ml-1 border-l border-white/[0.08] pl-2 sm:pl-3">
                <button
                  type="button"
                  onClick={() => setMostrarPerfil(!mostrarPerfil)}
                  aria-expanded={mostrarPerfil}
                  className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-white/[0.06] sm:gap-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-200 to-emerald-500 text-xs font-black text-[#073021] sm:h-10 sm:w-10">
                    {iniciales || "U"}
                  </div>

                  <div className="hidden text-left xl:block">
                    <p className="max-w-[150px] truncate text-[11px] font-black">
                      {nombreUsuario}
                    </p>

                    <p className="text-[9px] text-white/35">
                      {rolUsuario}
                    </p>
                  </div>

                  <span className="hidden text-white/40 sm:inline">⌄</span>
                </button>

                {mostrarPerfil && (
                  <div className="absolute right-0 top-full z-[1600] mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0a291f] p-2 shadow-2xl">
                    <div className="border-b border-white/[0.08] px-3 py-3">
                      <p className="truncate text-sm font-bold text-white">
                        {nombreUsuario}
                      </p>

                      <p className="mt-1 text-xs text-white/50">
                        {usuario?.email || ""}
                      </p>

                      <p className="mt-1 text-xs text-emerald-300">
                        {rolUsuario}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={cerrarSesion}
                      className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
                    >
                      <span>↪</span>
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-76px)] min-w-0">
          <Outlet />
        </main>
      </div>

      {/* PANEL DE AGRIBEST IA */}
      {mostrarIA && (
        <div className="fixed inset-x-3 top-[85px] z-[1200] mx-auto max-h-[calc(100dvh-105px)] w-auto max-w-[360px] overflow-y-auto rounded-3xl border border-emerald-400/15 bg-[#0a291f] shadow-2xl shadow-black/40 sm:inset-x-auto sm:right-5">
          <div className="border-b border-white/[0.07] bg-gradient-to-br from-[#0d3827] to-[#0a291f] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl text-emerald-300">
                ✦
              </div>

              <div className="flex-1">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/60">
                  Herramienta de apoyo
                </p>

                <h2 className="text-lg font-black">AgriBest IA</h2>
              </div>

              <button
                type="button"
                onClick={() => setMostrarIA(false)}
                aria-label="Cerrar asistente"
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
                  <p className="text-sm font-black">El Rosario</p>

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
                  type="button"
                  key={item}
                  onClick={() => {
                    setMostrarIA(false);
                    navigate("/ingeniero/diagnostico");
                  }}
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
              Abrir diagnóstico <span>→</span>
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
}