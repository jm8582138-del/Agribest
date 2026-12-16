import { useMemo, useState } from "react";

type Cultivo = {
  id: number;
  nombre: string;
  variedad: string;
  parcelas: number;
  hectareas: number;
  etapa: string;
  salud: number;
  rendimiento: string;
  estado: "Excelente" | "Bueno" | "Atención";
};

const cultivos: Cultivo[] = [
  {
    id: 1,
    nombre: "Maíz",
    variedad: "Pioneer P4082",
    parcelas: 9,
    hectareas: 45.2,
    etapa: "V6",
    salud: 91,
    rendimiento: "9.2 t/ha",
    estado: "Excelente",
  },
  {
    id: 2,
    nombre: "Frijol",
    variedad: "Azufrado",
    parcelas: 6,
    hectareas: 32.8,
    etapa: "Floración",
    salud: 86,
    rendimiento: "2.8 t/ha",
    estado: "Bueno",
  },
  {
    id: 3,
    nombre: "Chile",
    variedad: "Jalapeño",
    parcelas: 4,
    hectareas: 23.6,
    etapa: "Fructificación",
    salud: 72,
    rendimiento: "18.4 t/ha",
    estado: "Atención",
  },
  {
    id: 4,
    nombre: "Sorgo",
    variedad: "Híbrido 85",
    parcelas: 3,
    hectareas: 12.5,
    etapa: "Macollamiento",
    salud: 83,
    rendimiento: "6.4 t/ha",
    estado: "Bueno",
  },
  {
    id: 5,
    nombre: "Tomate",
    variedad: "Roma",
    parcelas: 2,
    hectareas: 9.5,
    etapa: "Fructificación",
    salud: 79,
    rendimiento: "48.2 t/ha",
    estado: "Bueno",
  },
];

export default function CultivosPage() {
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  const filtrados = useMemo(() => {
    return cultivos.filter((cultivo) => {
      const texto = busqueda.toLowerCase();

      const coincideTexto =
        cultivo.nombre.toLowerCase().includes(texto) ||
        cultivo.variedad.toLowerCase().includes(texto) ||
        cultivo.etapa.toLowerCase().includes(texto);

      const coincideFiltro =
        filtro === "Todos" || cultivo.estado === filtro;

      return coincideTexto && coincideFiltro;
    });
  }, [busqueda, filtro]);

  const hectareas = cultivos.reduce(
    (total, cultivo) => total + cultivo.hectareas,
    0,
  );

  const saludPromedio = Math.round(
    cultivos.reduce((total, cultivo) => total + cultivo.salud, 0) /
      cultivos.length,
  );

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8">
      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Producción agrícola
          </p>

          <h1 className="mt-1 text-3xl font-black">
            🌱 Cultivos
          </h1>

          <p className="mt-2 text-sm text-white/40">
            Consulta el estado y desarrollo de los cultivos
            registrados en AgriBest.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400">
          + Registrar cultivo
        </button>
      </div>

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Tipos de cultivo
          </p>

          <p className="mt-2 text-3xl font-black">
            {cultivos.length}
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Registrados
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Superficie cultivada
          </p>

          <p className="mt-2 text-3xl font-black">
            {hectareas.toFixed(1)}
            <span className="ml-1 text-sm text-white/30">
              ha
            </span>
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Superficie total
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Parcelas
          </p>

          <p className="mt-2 text-3xl font-black">
            24
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Con cultivos registrados
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Salud promedio
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            {saludPromedio}
            <span className="text-sm text-white/30">
              /100
            </span>
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Condición general
          </p>
        </div>
      </div>

      {/* BUSCADOR */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar cultivo, variedad o etapa..."
            className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
          />

          <div className="flex gap-2 overflow-x-auto">
            {["Todos", "Excelente", "Bueno", "Atención"].map(
              (estado) => (
                <button
                  key={estado}
                  onClick={() => setFiltro(estado)}
                  className={`whitespace-nowrap rounded-xl px-4 py-3 text-[10px] font-black ${
                    filtro === estado
                      ? "bg-emerald-500 text-[#062118]"
                      : "border border-white/[0.08] text-white/40"
                  }`}
                >
                  {estado}
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      {/* TABLA */}
      <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
        <div className="border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-black">
            Cultivos registrados
          </h2>

          <p className="mt-1 text-[10px] text-white/30">
            {filtrados.length} registros encontrados
          </p>
        </div>

        <div className="hidden grid-cols-6 gap-4 border-b border-white/[0.05] bg-white/[0.02] px-5 py-3 lg:grid">
          {[
            "Cultivo",
            "Variedad",
            "Parcelas",
            "Superficie",
            "Salud",
            "Estado",
          ].map((titulo) => (
            <span
              key={titulo}
              className="text-[9px] font-black uppercase tracking-wider text-white/25"
            >
              {titulo}
            </span>
          ))}
        </div>

        {filtrados.map((cultivo) => (
          <div
            key={cultivo.id}
            className="grid grid-cols-1 gap-4 border-b border-white/[0.05] px-5 py-5 lg:grid-cols-6 lg:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-xl">
                {cultivo.nombre === "Maíz"
                  ? "🌽"
                  : cultivo.nombre === "Frijol"
                    ? "🫘"
                    : cultivo.nombre === "Chile"
                      ? "🌶️"
                      : cultivo.nombre === "Tomate"
                        ? "🍅"
                        : "🌾"}
              </div>

              <div>
                <p className="text-xs font-black">
                  {cultivo.nombre}
                </p>

                <p className="text-[9px] text-white/30">
                  Cultivo agrícola
                </p>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold">
                {cultivo.variedad}
              </p>

              <p className="text-[8px] text-white/25">
                {cultivo.etapa}
              </p>
            </div>

            <div>
              <p className="text-sm font-black">
                {cultivo.parcelas}
              </p>

              <p className="text-[8px] text-white/25">
                parcelas
              </p>
            </div>

            <div>
              <p className="text-sm font-black">
                {cultivo.hectareas}
              </p>

              <p className="text-[8px] text-white/25">
                hectáreas
              </p>
            </div>

            <div>
              <div className="flex justify-between">
                <span
                  className={`text-[10px] font-black ${
                    cultivo.salud >= 85
                      ? "text-emerald-300"
                      : cultivo.salud >= 75
                        ? "text-yellow-300"
                        : "text-red-300"
                  }`}
                >
                  {cultivo.salud}/100
                </span>

                <span className="text-[8px] text-white/25">
                  {cultivo.rendimiento}
                </span>
              </div>

              <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full ${
                    cultivo.salud >= 85
                      ? "bg-emerald-400"
                      : cultivo.salud >= 75
                        ? "bg-yellow-400"
                        : "bg-red-400"
                  }`}
                  style={{
                    width: `${cultivo.salud}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <span
                className={`rounded-full px-2.5 py-1 text-[8px] font-black ${
                  cultivo.estado === "Excelente"
                    ? "bg-emerald-400/10 text-emerald-300"
                    : cultivo.estado === "Bueno"
                      ? "bg-yellow-400/10 text-yellow-300"
                      : "bg-red-400/10 text-red-300"
                }`}
              >
                {cultivo.estado}
              </span>
            </div>
          </div>
        ))}

        {filtrados.length === 0 && (
          <div className="px-6 py-16 text-center">
            <div className="text-4xl opacity-30">
              🌱
            </div>

            <p className="mt-3 text-sm font-black text-white/60">
              No encontramos cultivos
            </p>
          </div>
        )}
      </div>

      {/* TARJETAS INFERIORES */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
            Mejor condición
          </p>

          <p className="mt-3 text-xl font-black">
            🌽 Maíz
          </p>

          <p className="mt-1 text-[10px] text-emerald-300">
            Salud: 91/100
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Mayor superficie
          </p>

          <p className="mt-3 text-xl font-black">
            🌽 Maíz
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            45.2 hectáreas
          </p>
        </div>

        <div className="rounded-3xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-red-300/50">
            Requiere atención
          </p>

          <p className="mt-3 text-xl font-black">
            🌶️ Chile
          </p>

          <p className="mt-1 text-[10px] text-red-300">
            Salud: 72/100
          </p>
        </div>
      </div>
    </div>
  );
}