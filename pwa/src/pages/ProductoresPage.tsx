import { useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type Productor = {
  id: number;
  nombre: string;
  iniciales: string;
  ubicacion: string;
  telefono: string;
  parcelas: number;
  hectareas: number;
  cultivos: string[];
  estado: "Activo" | "Pendiente" | "Atención";
  ultimaVisita: string;
};

const productores: Productor[] = [
  {
    id: 1,
    nombre: "Carlos Ramírez",
    iniciales: "CR",
    ubicacion: "El Rosario, Sinaloa",
    telefono: "667 245 1830",
    parcelas: 5,
    hectareas: 32.4,
    cultivos: ["Maíz", "Frijol"],
    estado: "Activo",
    ultimaVisita: "Hoy, 08:30",
  },
  {
    id: 2,
    nombre: "María González",
    iniciales: "MG",
    ubicacion: "Los Mochis, Sinaloa",
    telefono: "668 314 7290",
    parcelas: 4,
    hectareas: 26.8,
    cultivos: ["Maíz"],
    estado: "Activo",
    ultimaVisita: "Ayer, 16:20",
  },
  {
    id: 3,
    nombre: "José Hernández",
    iniciales: "JH",
    ubicacion: "Culiacán, Sinaloa",
    telefono: "667 582 1940",
    parcelas: 7,
    hectareas: 48.2,
    cultivos: ["Chile", "Tomate"],
    estado: "Atención",
    ultimaVisita: "18 Jun, 11:40",
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    iniciales: "AM",
    ubicacion: "Navolato, Sinaloa",
    telefono: "672 194 5830",
    parcelas: 3,
    hectareas: 18.7,
    cultivos: ["Frijol", "Maíz"],
    estado: "Activo",
    ultimaVisita: "17 Jun, 09:15",
  },
  {
    id: 5,
    nombre: "Roberto López",
    iniciales: "RL",
    ubicacion: "Guasave, Sinaloa",
    telefono: "687 426 3810",
    parcelas: 6,
    hectareas: 41.5,
    cultivos: ["Maíz", "Sorgo"],
    estado: "Pendiente",
    ultimaVisita: "15 Jun, 14:10",
  },
  {
    id: 6,
    nombre: "Laura Torres",
    iniciales: "LT",
    ubicacion: "Angostura, Sinaloa",
    telefono: "697 315 8420",
    parcelas: 4,
    hectareas: 27.3,
    cultivos: ["Tomate", "Chile"],
    estado: "Activo",
    ultimaVisita: "14 Jun, 10:30",
  },
];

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

export default function ProductoresPage() {
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");

  const productoresFiltrados = useMemo(() => {
    return productores.filter((productor) => {
      const texto = busqueda.toLowerCase().trim();

      const coincideBusqueda =
        productor.nombre.toLowerCase().includes(texto) ||
        productor.ubicacion.toLowerCase().includes(texto) ||
        productor.cultivos.some((cultivo) =>
          cultivo.toLowerCase().includes(texto),
        );

      const coincideEstado =
        filtroEstado === "Todos" ||
        productor.estado === filtroEstado;

      return coincideBusqueda && coincideEstado;
    });
  }, [busqueda, filtroEstado]);

  const hectareas = productores.reduce(
    (total, productor) => total + productor.hectareas,
    0,
  );

  const parcelas = productores.reduce(
    (total, productor) => total + productor.parcelas,
    0,
  );

  const activos = productores.filter(
    (productor) => productor.estado === "Activo",
  ).length;

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">
      {/* =====================================================
          CABECERA
      ====================================================== */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
              👨‍🌾
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
                Gestión de productores
              </p>

              <h1 className="mt-1 text-2xl font-black tracking-tight lg:text-3xl">
                Productores
              </h1>
            </div>
          </div>

          <p className="mt-3 max-w-2xl text-sm text-white/40">
            Consulta y administra la información de los
            productores asociados a tu operación agrícola.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
        >
          <span className="text-base">+</span>
          Nuevo productor
        </button>
      </div>

      {/* =====================================================
          KPIs
      ====================================================== */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
              <Icon size={18}>👥</Icon>
            </div>

            <span className="text-[9px] font-black text-emerald-300">
              +4.2%
            </span>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
            Productores registrados
          </p>

          <p className="mt-1 text-3xl font-black">
            {productores.length}
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
              <Icon size={18}>◈</Icon>
            </div>

            <span className="text-[9px] font-black text-white/30">
              Total
            </span>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
            Parcelas asociadas
          </p>

          <p className="mt-1 text-3xl font-black">
            {parcelas}
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-300">
              <Icon size={18}>🌿</Icon>
            </div>

            <span className="text-[9px] font-black text-emerald-300">
              En operación
            </span>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
            Superficie administrada
          </p>

          <p className="mt-1 text-3xl font-black">
            {hectareas.toFixed(1)}
            <span className="ml-1 text-sm text-white/30">
              ha
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-300">
              <Icon size={18}>✓</Icon>
            </div>

            <span className="text-[9px] font-black text-emerald-300">
              {Math.round((activos / productores.length) * 100)}%
            </span>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
            Productores activos
          </p>

          <p className="mt-1 text-3xl font-black">
            {activos}
          </p>
        </div>
      </div>

      {/* =====================================================
          BUSCADOR Y FILTROS
      ====================================================== */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/25">
              ⌕
            </span>

            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar productor, ubicación o cultivo..."
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.035] py-3 pl-11 pr-4 text-xs font-medium text-white outline-none placeholder:text-white/25 transition focus:border-emerald-400/30 focus:bg-white/[0.06]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {["Todos", "Activo", "Atención", "Pendiente"].map(
              (estado) => (
                <button
                  type="button"
                  key={estado}
                  onClick={() => setFiltroEstado(estado)}
                  className={`whitespace-nowrap rounded-xl px-4 py-3 text-[10px] font-black transition ${
                    filtroEstado === estado
                      ? "bg-emerald-500 text-[#062118]"
                      : "border border-white/[0.08] bg-white/[0.035] text-white/45 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {estado}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-[10px] font-black text-white/45 transition hover:bg-white/[0.07] hover:text-white"
          >
            ⚙ Filtros
          </button>
        </div>
      </div>

      {/* =====================================================
          TABLA
      ====================================================== */}
      <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
        <div className="flex flex-col gap-2 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-black">
              Registro de productores
            </h2>

            <p className="mt-0.5 text-[10px] text-white/30">
              {productoresFiltrados.length} productores encontrados
            </p>
          </div>

          <button
            type="button"
            className="text-[10px] font-black text-emerald-300 transition hover:text-emerald-200"
          >
            Exportar información ↓
          </button>
        </div>

        {/* ENCABEZADOS */}
        <div className="hidden grid-cols-[2fr_1.5fr_0.7fr_0.8fr_1fr_0.8fr] gap-4 border-b border-white/[0.05] bg-white/[0.025] px-5 py-3 lg:grid">
          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Productor
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Ubicación
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Parcelas
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Superficie
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Cultivos
          </span>

          <span className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Estado
          </span>
        </div>

        {/* FILAS */}
        <div>
          {productoresFiltrados.map((productor) => (
            <button
              type="button"
              key={productor.id}
              onClick={() =>
                navigate(
                  `/ingeniero/productores/${productor.id}`,
                )
              }
              className="group grid w-full grid-cols-1 gap-4 border-b border-white/[0.05] px-5 py-5 text-left transition hover:bg-emerald-400/[0.035] lg:grid-cols-[2fr_1.5fr_0.7fr_0.8fr_1fr_0.8fr] lg:items-center"
            >
              {/* PRODUCTOR */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300/20 to-emerald-600/30 text-xs font-black text-emerald-200">
                  {productor.iniciales}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xs font-black text-white group-hover:text-emerald-300">
                    {productor.nombre}
                  </p>

                  <p className="mt-1 text-[9px] text-white/30">
                    {productor.telefono}
                  </p>
                </div>
              </div>

              {/* UBICACIÓN */}
              <div className="flex items-center gap-2">
                <span className="text-emerald-300/60">
                  📍
                </span>

                <div>
                  <p className="text-[10px] font-bold text-white/65">
                    {productor.ubicacion}
                  </p>

                  <p className="mt-1 text-[8px] text-white/25">
                    Última visita: {productor.ultimaVisita}
                  </p>
                </div>
              </div>

              {/* PARCELAS */}
              <div>
                <p className="text-sm font-black">
                  {productor.parcelas}
                </p>

                <p className="text-[8px] text-white/25">
                  unidades
                </p>
              </div>

              {/* SUPERFICIE */}
              <div>
                <p className="text-sm font-black">
                  {productor.hectareas}
                </p>

                <p className="text-[8px] text-white/25">
                  hectáreas
                </p>
              </div>

              {/* CULTIVOS */}
              <div className="flex flex-wrap gap-1.5">
                {productor.cultivos.map((cultivo) => (
                  <span
                    key={cultivo}
                    className="rounded-lg border border-emerald-400/10 bg-emerald-400/[0.06] px-2 py-1 text-[8px] font-bold text-emerald-200/70"
                  >
                    {cultivo}
                  </span>
                ))}
              </div>

              {/* ESTADO */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-[8px] font-black ${
                    productor.estado === "Activo"
                      ? "bg-emerald-400/10 text-emerald-300"
                      : productor.estado === "Atención"
                        ? "bg-red-400/10 text-red-300"
                        : "bg-yellow-400/10 text-yellow-300"
                  }`}
                >
                  {productor.estado}
                </span>

                <span className="text-white/20 transition group-hover:translate-x-1 group-hover:text-emerald-300">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* SIN RESULTADOS */}
        {productoresFiltrados.length === 0 && (
          <div className="px-6 py-16 text-center">
            <div className="text-4xl opacity-30">
              🔎
            </div>

            <p className="mt-3 text-sm font-black text-white/60">
              No encontramos productores
            </p>

            <p className="mt-1 text-[10px] text-white/25">
              Intenta cambiar la búsqueda o los filtros.
            </p>
          </div>
        )}
      </div>

      {/* =====================================================
          RESUMEN INFERIOR
      ====================================================== */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* DISTRIBUCIÓN */}
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black">
                Distribución de superficie
              </h3>

              <p className="mt-1 text-[10px] text-white/30">
                Superficie administrada por los productores
              </p>
            </div>

            <span className="text-xs font-black text-emerald-300">
              {hectareas.toFixed(1)} ha
            </span>
          </div>

          <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/[0.05]">
            <div className="flex h-full w-full">
              <div className="w-[38%] bg-emerald-500" />
              <div className="w-[25%] bg-lime-400" />
              <div className="w-[20%] bg-yellow-400" />
              <div className="w-[10%] bg-orange-400" />
              <div className="w-[7%] bg-red-400" />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ["Maíz", "38%", "bg-emerald-500"],
              ["Frijol", "25%", "bg-lime-400"],
              ["Chile", "20%", "bg-yellow-400"],
              ["Tomate", "10%", "bg-orange-400"],
              ["Sorgo", "7%", "bg-red-400"],
            ].map(([nombre, porcentaje, color]) => (
              <div
                key={nombre}
                className="flex items-center gap-2"
              >
                <span
                  className={`h-2 w-2 rounded-full ${color}`}
                />

                <div>
                  <p className="text-[9px] text-white/35">
                    {nombre}
                  </p>

                  <p className="text-[10px] font-black">
                    {porcentaje}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PRÓXIMAS VISITAS */}
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                Seguimiento
              </p>

              <h3 className="mt-1 text-lg font-black">
                Próximas visitas
              </h3>
            </div>

            <span className="text-2xl">
              📅
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {[
              ["Hoy", "Carlos Ramírez", "El Rosario", "08:30"],
              ["Hoy", "María González", "Los Mochis", "11:00"],
              ["Mañana", "José Hernández", "Culiacán", "09:30"],
            ].map(([dia, nombre, lugar, hora]) => (
              <div
                key={`${nombre}-${hora}`}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.035] p-3"
              >
                <div className="flex h-9 w-9 flex-col items-center justify-center rounded-lg bg-emerald-400/10">
                  <span className="text-[8px] font-black text-emerald-300">
                    {dia}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-black">
                    {nombre}
                  </p>

                  <p className="text-[8px] text-white/30">
                    {lugar}
                  </p>
                </div>

                <span className="text-[9px] font-bold text-white/40">
                  {hora}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}