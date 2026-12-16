import { useState } from "react";

type Diagnostico = {
  id: number;
  parcela: string;
  productor: string;
  cultivo: string;
  problema: string;
  severidad: "Baja" | "Media" | "Alta";
  confianza: number;
  fecha: string;
  estado: "Nuevo" | "En revisión" | "Atendido";
};

const diagnosticos: Diagnostico[] = [
  {
    id: 1,
    parcela: "San Miguel",
    productor: "José Hernández",
    cultivo: "Chile",
    problema: "Estrés hídrico",
    severidad: "Alta",
    confianza: 91,
    fecha: "Hoy, 08:20",
    estado: "Nuevo",
  },
  {
    id: 2,
    parcela: "Santa Elena",
    productor: "Roberto López",
    cultivo: "Maíz",
    problema: "Posible deficiencia de nitrógeno",
    severidad: "Media",
    confianza: 84,
    fecha: "Hoy, 07:45",
    estado: "En revisión",
  },
  {
    id: 3,
    parcela: "El Rosario",
    productor: "María González",
    cultivo: "Maíz",
    problema: "Variación de vigor",
    severidad: "Baja",
    confianza: 78,
    fecha: "Ayer, 16:30",
    estado: "Atendido",
  },
  {
    id: 4,
    parcela: "La Palma",
    productor: "Carlos Ramírez",
    cultivo: "Maíz",
    problema: "Zona de humedad irregular",
    severidad: "Media",
    confianza: 82,
    fecha: "Ayer, 14:10",
    estado: "En revisión",
  },
];

export default function DiagnosticoPage() {
  const [diagnosticoActivo, setDiagnosticoActivo] =
    useState<Diagnostico>(diagnosticos[0]);

  const [filtro, setFiltro] = useState("Todos");

  const diagnosticosFiltrados =
    filtro === "Todos"
      ? diagnosticos
      : diagnosticos.filter(
          (diagnostico) => diagnostico.estado === filtro,
        );

  const colorSeveridad = (
    severidad: Diagnostico["severidad"],
  ) => {
    if (severidad === "Alta") {
      return "bg-red-400/10 text-red-300";
    }

    if (severidad === "Media") {
      return "bg-yellow-400/10 text-yellow-300";
    }

    return "bg-emerald-400/10 text-emerald-300";
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">
      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Análisis agronómico
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            🔎 Diagnóstico
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Analiza problemas detectados en campo y consulta
            evidencias para apoyar la toma de decisiones
            agronómicas.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400">
          + Nuevo diagnóstico
        </button>
      </div>

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Diagnósticos
          </p>

          <p className="mt-2 text-3xl font-black">
            24
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Registrados
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Alta prioridad
          </p>

          <p className="mt-2 text-3xl font-black text-red-300">
            3
          </p>

          <p className="mt-1 text-[9px] text-red-300">
            Revisión requerida
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            En revisión
          </p>

          <p className="mt-2 text-3xl font-black text-yellow-300">
            7
          </p>

          <p className="mt-1 text-[9px] text-yellow-300">
            Casos activos
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Confianza promedio
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            84%
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Evidencia disponible
          </p>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[370px_minmax(0,1fr)]">
        {/* LISTA */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-black">
              Diagnósticos recientes
            </h2>

            <p className="mt-1 text-[10px] text-white/30">
              Selecciona un caso para consultar sus detalles
            </p>
          </div>

          <div className="border-b border-white/[0.05] p-3">
            <div className="flex gap-2 overflow-x-auto">
              {["Todos", "Nuevo", "En revisión", "Atendido"].map(
                (estado) => (
                  <button
                    key={estado}
                    onClick={() => setFiltro(estado)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-black ${
                      filtro === estado
                        ? "bg-emerald-500 text-[#062118]"
                        : "bg-white/[0.04] text-white/35"
                    }`}
                  >
                    {estado}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto p-3">
            {diagnosticosFiltrados.map((diagnostico) => (
              <button
                key={diagnostico.id}
                onClick={() =>
                  setDiagnosticoActivo(diagnostico)
                }
                className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
                  diagnosticoActivo.id === diagnostico.id
                    ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                    : "border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorSeveridad(
                      diagnostico.severidad,
                    )}`}
                  >
                    ⚠
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-black">
                        {diagnostico.problema}
                      </p>

                      <span
                        className={`rounded-full px-2 py-1 text-[7px] font-black ${colorSeveridad(
                          diagnostico.severidad,
                        )}`}
                      >
                        {diagnostico.severidad}
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/35">
                      {diagnostico.parcela} ·{" "}
                      {diagnostico.cultivo}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[8px] text-white/25">
                        {diagnostico.fecha}
                      </span>

                      <span className="text-[8px] font-black text-emerald-300">
                        {diagnostico.confianza}% confianza
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* DETALLE */}
        <div className="space-y-5">
          {/* DIAGNÓSTICO PRINCIPAL */}
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
            <div className="border-b border-white/[0.07] bg-gradient-to-r from-emerald-900/30 to-transparent p-5">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                    Resultado del análisis
                  </p>

                  <h2 className="mt-2 text-2xl font-black">
                    {diagnosticoActivo.problema}
                  </h2>

                  <p className="mt-1 text-xs text-white/35">
                    {diagnosticoActivo.parcela} ·{" "}
                    {diagnosticoActivo.productor}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-[9px] font-black ${colorSeveridad(
                    diagnosticoActivo.severidad,
                  )}`}
                >
                  Prioridad {diagnosticoActivo.severidad}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <p className="text-[8px] uppercase tracking-wider text-white/25">
                  Cultivo
                </p>

                <p className="mt-2 text-sm font-black">
                  {diagnosticoActivo.cultivo}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <p className="text-[8px] uppercase tracking-wider text-white/25">
                  Confianza
                </p>

                <p className="mt-2 text-sm font-black text-emerald-300">
                  {diagnosticoActivo.confianza}%
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <p className="text-[8px] uppercase tracking-wider text-white/25">
                  Estado
                </p>

                <p className="mt-2 text-sm font-black">
                  {diagnosticoActivo.estado}
                </p>
              </div>
            </div>
          </div>

          {/* EVIDENCIA */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
              <div className="border-b border-white/[0.07] px-5 py-4">
                <h3 className="font-black">
                  Evidencia visual
                </h3>

                <p className="mt-1 text-[10px] text-white/30">
                  Imagen de referencia de la parcela
                </p>
              </div>

              <div className="relative m-4 flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#315c34] via-[#58763b] to-[#203f2a]">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute left-[10%] top-[10%] h-24 w-40 rotate-6 rounded-[50%] border-2 border-white/30" />

                  <div className="absolute right-[5%] top-[30%] h-32 w-48 -rotate-12 rounded-[50%] border-2 border-white/20" />

                  <div className="absolute bottom-[5%] left-[25%] h-28 w-56 rotate-3 rounded-[50%] border-2 border-white/20" />
                </div>

                <div className="relative text-center">
                  <div className="text-5xl">
                    🌶️
                  </div>

                  <p className="mt-3 text-xs font-black">
                    Evidencia de campo
                  </p>

                  <p className="mt-1 text-[9px] text-white/50">
                    Análisis visual pendiente de validación
                  </p>
                </div>

                <span className="absolute bottom-3 right-3 rounded-lg bg-black/30 px-2 py-1 text-[8px] font-bold text-white/60">
                  Campo · Hoy 08:20
                </span>
              </div>
            </div>

            {/* INDICADORES */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
              <h3 className="font-black">
                Indicadores relacionados
              </h3>

              <p className="mt-1 text-[10px] text-white/30">
                Variables utilizadas en el análisis
              </p>

              <div className="mt-5 space-y-4">
                {[
                  ["NDVI", "0.43", "↓ Bajo", "bg-red-400", "43%"],
                  ["NDMI", "0.31", "↓ Bajo", "bg-red-400", "31%"],
                  [
                    "Humedad",
                    "42%",
                    "↓ Insuficiente",
                    "bg-yellow-400",
                    "42%",
                  ],
                  [
                    "Temperatura",
                    "31°C",
                    "↑ Elevada",
                    "bg-orange-400",
                    "72%",
                  ],
                ].map(
                  ([nombre, valor, estado, color, width]) => (
                    <div key={nombre}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[9px] font-black">
                            {nombre}
                          </p>

                          <p className="text-[8px] text-white/25">
                            {estado}
                          </p>
                        </div>

                        <span className="text-xs font-black">
                          {valor}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width }}
                        />
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* CONCLUSIÓN */}
          <div className="rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5">
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
                ✦
              </div>

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                  Análisis agronómico
                </p>

                <h3 className="mt-1 text-base font-black">
                  Interpretación preliminar
                </h3>

                <p className="mt-2 max-w-3xl text-xs leading-5 text-white/40">
                  Los indicadores disponibles muestran una
                  condición que requiere revisión en campo.
                  La combinación de baja humedad y valores
                  reducidos de NDVI y NDMI puede estar
                  relacionada con estrés del cultivo.
                </p>
              </div>
            </div>
          </div>

          {/* ACCIONES */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button className="rounded-2xl bg-emerald-500 px-4 py-4 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400">
              ✓ Marcar como atendido
            </button>

            <button className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-4 text-[10px] font-black text-white/60 transition hover:bg-white/[0.07] hover:text-white">
              📋 Crear recomendación
            </button>

            <button className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-4 text-[10px] font-black text-white/60 transition hover:bg-white/[0.07] hover:text-white">
              📓 Agregar a bitácora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}