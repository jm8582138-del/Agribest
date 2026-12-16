import { useState } from "react";

const reportes = [
  {
    id: 1,
    titulo: "Reporte general de parcelas",
    descripcion:
      "Resumen del estado actual de las unidades agrícolas monitoreadas.",
    tipo: "Operativo",
    periodo: "Septiembre 2026",
    parcelas: 5,
    estado: "Disponible",
  },
  {
    id: 2,
    titulo: "Reporte de monitoreo",
    descripcion:
      "Indicadores de vegetación, humedad y condición general de los cultivos.",
    tipo: "Monitoreo",
    periodo: "Últimos 30 días",
    parcelas: 5,
    estado: "Disponible",
  },
  {
    id: 3,
    titulo: "Reporte de aplicaciones",
    descripcion:
      "Aplicaciones realizadas y programadas por parcela y cultivo.",
    tipo: "Aplicaciones",
    periodo: "Septiembre 2026",
    parcelas: 5,
    estado: "Disponible",
  },
  {
    id: 4,
    titulo: "Reporte de alertas",
    descripcion:
      "Historial de alertas generadas, atendidas y pendientes.",
    tipo: "Alertas",
    periodo: "Últimos 30 días",
    parcelas: 5,
    estado: "Disponible",
  },
];

export default function ReportesPage() {
  const [tipo, setTipo] = useState("Todos");
  const [periodo, setPeriodo] = useState("Septiembre 2026");
  const [seleccionado, setSeleccionado] = useState(reportes[0]);

  const reportesFiltrados =
    tipo === "Todos"
      ? reportes
      : reportes.filter((reporte) => reporte.tipo === tipo);

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-emerald-300/60">
            AgriBest · Información agrícola
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight">
            Reportes
          </h1>

          <p className="mt-2 max-w-2xl text-sm font-medium text-white/45">
            Consulta y prepara reportes de operación, monitoreo,
            aplicaciones y alertas de las unidades agrícolas.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400">
          + Generar reporte
        </button>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Reportes disponibles
          </p>

          <p className="mt-3 text-3xl font-black">
            {reportes.length}
          </p>

          <p className="mt-1 text-[11px] text-white/35">
            Información operativa
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200/40">
            Parcelas monitoreadas
          </p>

          <p className="mt-3 text-3xl font-black text-emerald-300">
            5
          </p>

          <p className="mt-1 text-[11px] text-emerald-200/45">
            Unidades activas
          </p>
        </div>

        <div className="rounded-3xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-blue-200/40">
            Cultivos
          </p>

          <p className="mt-3 text-3xl font-black text-blue-300">
            3
          </p>

          <p className="mt-1 text-[11px] text-blue-200/45">
            Cultivos registrados
          </p>
        </div>

        <div className="rounded-3xl border border-amber-400/10 bg-amber-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-amber-200/40">
            Periodo
          </p>

          <p className="mt-3 text-lg font-black text-amber-300">
            Sep 2026
          </p>

          <p className="mt-1 text-[11px] text-amber-200/45">
            Periodo seleccionado
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              "Todos",
              "Operativo",
              "Monitoreo",
              "Aplicaciones",
              "Alertas",
            ].map((opcion) => (
              <button
                key={opcion}
                onClick={() => setTipo(opcion)}
                className={`rounded-xl px-3 py-2 text-[10px] font-black transition ${
                  tipo === opcion
                    ? "bg-emerald-500 text-[#061b15]"
                    : "border border-white/[0.08] bg-white/[0.025] text-white/45 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>

          <select
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
            className="rounded-xl border border-white/[0.08] bg-[#0b281f] px-4 py-2.5 text-xs font-bold text-white/60 outline-none focus:border-emerald-400/40"
          >
            <option>Septiembre 2026</option>
            <option>Agosto 2026</option>
            <option>Julio 2026</option>
            <option>Últimos 30 días</option>
          </select>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_350px]">
        {/* LISTA */}
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-black">
                Reportes disponibles
              </p>

              <p className="mt-1 text-[10px] text-white/30">
                Selecciona un reporte para consultar su información.
              </p>
            </div>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[9px] font-black text-emerald-300">
              {reportesFiltrados.length} REPORTES
            </span>
          </div>

          <div className="space-y-3">
            {reportesFiltrados.map((reporte) => (
              <button
                key={reporte.id}
                onClick={() => setSeleccionado(reporte)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  seleccionado.id === reporte.id
                    ? "border-emerald-400/30 bg-emerald-500/[0.07]"
                    : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-sm">
                      ▤
                    </div>

                    <div>
                      <p className="text-sm font-black text-white/85">
                        {reporte.titulo}
                      </p>

                      <p className="mt-1 max-w-xl text-[11px] leading-5 text-white/35">
                        {reporte.descripcion}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-black text-emerald-300">
                    {reporte.estado}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pl-[52px]">
                  <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/45">
                    {reporte.tipo}
                  </span>

                  <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/45">
                    {reporte.periodo}
                  </span>

                  <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/45">
                    {reporte.parcelas} parcelas
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* DETALLE */}
        <aside className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
            Vista previa
          </p>

          <h2 className="mt-2 text-lg font-black leading-tight">
            {seleccionado.titulo}
          </h2>

          <p className="mt-3 text-xs leading-5 text-white/40">
            {seleccionado.descripcion}
          </p>

          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3">
              <span className="text-[9px] font-black uppercase text-white/25">
                Tipo
              </span>

              <span className="text-xs font-bold text-white/70">
                {seleccionado.tipo}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3">
              <span className="text-[9px] font-black uppercase text-white/25">
                Periodo
              </span>

              <span className="text-xs font-bold text-white/70">
                {seleccionado.periodo}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3">
              <span className="text-[9px] font-black uppercase text-white/25">
                Parcelas
              </span>

              <span className="text-xs font-bold text-white/70">
                {seleccionado.parcelas}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3">
              <span className="text-[9px] font-black uppercase text-white/25">
                Estado
              </span>

              <span className="text-xs font-bold text-emerald-300">
                {seleccionado.estado}
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] p-4">
            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
              Contenido
            </p>

            <div className="mt-3 space-y-2">
              {[
                "Resumen ejecutivo",
                "Indicadores agrícolas",
                "Actividades registradas",
                "Eventos y alertas",
                "Observaciones técnicas",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-[9px] text-emerald-300">
                    ✓
                  </span>

                  <span className="text-[10px] font-medium text-white/45">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400">
            Generar reporte
          </button>

          <button className="mt-2 w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-xs font-black text-white/55 transition hover:bg-white/[0.06] hover:text-white">
            Ver reporte
          </button>
        </aside>
      </div>

      {/* PIE */}
      <div className="mt-6 rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-black text-white/70">
              Información centralizada
            </p>

            <p className="mt-1 text-[10px] text-white/30">
              AgriBest organiza la información operativa para facilitar
              la consulta y trazabilidad de cada unidad agrícola.
            </p>
          </div>

          <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[9px] font-black text-white/35">
            PERIODO · {periodo}
          </span>
        </div>
      </div>
    </div>
  );
}