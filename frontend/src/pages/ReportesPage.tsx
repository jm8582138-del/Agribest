import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  type CultivoApi,
  type ParcelaApi,
} from "../datos";

// Los reportes se generan en el navegador con los datos reales de la base
// y se pueden descargar en CSV (se abre con Excel).

type Registro = Record<string, unknown> & {
  id: number;
  createdAt: string;
  parcelId: number;
  parcel?: ParcelaApi | null;
  planting?: CultivoApi | null;
};

type Datos = {
  parcels: (ParcelaApi & { id: number; createdAt: string })[];
  diagnoses: Registro[];
  recommendations: Registro[];
  applications: Registro[];
  alerts: Registro[];
};

type TipoReporte = "Operativo" | "Diagnósticos" | "Aplicaciones" | "Alertas";

type Reporte = {
  id: TipoReporte;
  titulo: string;
  descripcion: string;
  columnas: string[];
  filas: string[][];
  resumen: [string, string | number][];
};

const PERIODOS = ["Todo el historial", "Últimos 30 días", "Este mes"];

const t = (v: unknown) => (v === null || v === undefined ? "" : String(v));

const traducirEstado = (estado: unknown) =>
  ({
    pending: "Pendiente",
    in_review: "En revisión",
    in_progress: "En seguimiento",
    resolved: "Atendido",
    completed: "Completada",
  })[t(estado)] ?? t(estado);

export default function ReportesPage() {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [tipo, setTipo] = useState("Todos");
  const [periodo, setPeriodo] = useState(PERIODOS[0]);
  const [idSeleccionado, setIdSeleccionado] = useState<TipoReporte>("Operativo");
  const [mensaje, setMensaje] = useState("");
  const [ahora] = useState(() => Date.now());

  useEffect(() => {
    let cancelado = false;
    const rutas = ["parcels", "diagnoses", "recommendations", "applications", "alerts"] as const;

    Promise.all(rutas.map((r) => apiFetch(r)))
      .then(async (respuestas) => {
        const fallida = respuestas.find((r) => !r.ok);
        if (fallida) throw new Error(await leerError(fallida));
        return Promise.all(respuestas.map((r) => r.json()));
      })
      .then(([parcels, diagnoses, recommendations, applications, alerts]) => {
        if (!cancelado) setDatos({ parcels, diagnoses, recommendations, applications, alerts });
      })
      .catch((e) => {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudieron cargar los datos."));
      });

    return () => {
      cancelado = true;
    };
  }, []);

  // Filtro por periodo según la fecha de registro
  const enPeriodo = (fecha: unknown) => {
    const f = new Date(t(fecha)).getTime();
    if (periodo === "Últimos 30 días") return ahora - f <= 30 * 24 * 60 * 60 * 1000;
    if (periodo === "Este mes") {
      const d = new Date(f);
      const hoy = new Date(ahora);
      return d.getMonth() === hoy.getMonth() && d.getFullYear() === hoy.getFullYear();
    }
    return true;
  };

  const reportes: Reporte[] = useMemo(() => {
    if (!datos) return [];

    const diagnoses = datos.diagnoses.filter((d) => enPeriodo(d.createdAt));
    const recommendations = datos.recommendations.filter((r) => enPeriodo(r.createdAt));
    const applications = datos.applications.filter((a) => enPeriodo(a.applicationDate));
    const alerts = datos.alerts.filter((a) => enPeriodo(a.createdAt));

    const casosDe = (lista: Registro[], parcelId: number) =>
      lista.filter((x) => x.parcelId === parcelId).length;

    return [
      {
        id: "Operativo",
        titulo: "Reporte general de parcelas",
        descripcion: "Parcelas con su productor, cultivos y actividad registrada en el periodo.",
        columnas: ["Parcela", "Productor", "Superficie (ha)", "Cultivos", "Diagnósticos", "Aplicaciones", "Alertas"],
        filas: datos.parcels.map((p) => [
          p.name,
          p.producer?.name ?? "",
          t(p.area),
          p.plantings?.map((c) => c.crop).join(", ") ?? "",
          String(casosDe(diagnoses, p.id)),
          String(casosDe(applications, p.id)),
          String(casosDe(alerts, p.id)),
        ]),
        resumen: [
          ["Parcelas", datos.parcels.length],
          ["Superficie total (ha)", datos.parcels.reduce((s, p) => s + (p.area ?? 0), 0).toFixed(1)],
          ["Recomendaciones", recommendations.length],
        ],
      },
      {
        id: "Diagnósticos",
        titulo: "Reporte de diagnósticos",
        descripcion: "Problemas detectados en campo, su prioridad y estado de atención.",
        columnas: ["Fecha", "Parcela", "Problema", "Prioridad", "Confianza (%)", "Estado"],
        filas: diagnoses.map((d) => [
          formatearFecha(d.createdAt),
          d.parcel?.name ?? "",
          t(d.problemDescription),
          t(d.severity),
          t(d.confidence),
          traducirEstado(d.status),
        ]),
        resumen: [
          ["Diagnósticos", diagnoses.length],
          ["Prioridad alta", diagnoses.filter((d) => d.severity === "Alta").length],
          ["Atendidos", diagnoses.filter((d) => d.status === "resolved").length],
        ],
      },
      {
        id: "Aplicaciones",
        titulo: "Reporte de aplicaciones",
        descripcion: "Aplicaciones realizadas y programadas por parcela y cultivo.",
        columnas: ["Fecha", "Parcela", "Cultivo", "Producto", "Tipo", "Dosis", "Estado"],
        filas: applications.map((a) => [
          formatearFecha(t(a.applicationDate)),
          a.parcel?.name ?? "",
          a.planting?.crop ?? "",
          t(a.product),
          t(a.method),
          t(a.dose),
          a.completed ? "Aplicada" : "Programada",
        ]),
        resumen: [
          ["Aplicaciones", applications.length],
          ["Aplicadas", applications.filter((a) => a.completed).length],
          ["Programadas", applications.filter((a) => !a.completed).length],
        ],
      },
      {
        id: "Alertas",
        titulo: "Reporte de alertas",
        descripcion: "Historial de alertas generadas, atendidas y pendientes.",
        columnas: ["Fecha", "Parcela", "Título", "Tipo", "Prioridad", "Estado"],
        filas: alerts.map((a) => [
          formatearFecha(a.createdAt),
          a.parcel?.name ?? "",
          t(a.title),
          t(a.type),
          t(a.severity),
          traducirEstado(a.status),
        ]),
        resumen: [
          ["Alertas", alerts.length],
          ["Abiertas", alerts.filter((a) => a.status !== "resolved").length],
          ["Atendidas", alerts.filter((a) => a.status === "resolved").length],
        ],
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datos, periodo]);

  const filtrados = tipo === "Todos" ? reportes : reportes.filter((r) => r.id === tipo);
  const seleccionado = reportes.find((r) => r.id === idSeleccionado) ?? null;

  // Descarga el reporte como CSV con acentos compatibles con Excel
  const descargarCsv = (reporte: Reporte) => {
    const escapar = (valor: string) => `"${valor.replace(/"/g, '""')}"`;
    const contenido = [reporte.columnas, ...reporte.filas]
      .map((fila) => fila.map(escapar).join(","))
      .join("\r\n");

    const archivo = new Blob(["﻿" + contenido], { type: "text/csv;charset=utf-8" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(archivo);
    enlace.download = `${reporte.titulo} - ${periodo}.csv`;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      <div className="mb-7">
        <p className="text-[9px] font-black uppercase tracking-[0.22em] text-emerald-300/60">
          AgriBest · Información agrícola
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Reportes</h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-white/45">
          Reportes generados con los datos registrados. Descárgalos en CSV para abrirlos en Excel.
        </p>
      </div>

      {!datos && !mensaje && <p className="text-xs text-white/50">Cargando datos...</p>}

      {mensaje && (
        <p className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
          {mensaje}
        </p>
      )}

      {/* FILTROS */}
      <div className="flex flex-col gap-3 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {["Todos", "Operativo", "Diagnósticos", "Aplicaciones", "Alertas"].map((opcion) => (
            <button
              key={opcion}
              onClick={() => setTipo(opcion)}
              className={`rounded-xl px-3 py-2 text-[10px] font-black transition ${
                tipo === opcion
                  ? "bg-emerald-500 text-[#061b15]"
                  : "border border-white/[0.08] bg-white/[0.025] text-white/45 hover:bg-white/[0.06]"
              }`}
            >
              {opcion}
            </button>
          ))}
        </div>

        <select
          value={periodo}
          onChange={(e) => setPeriodo(e.target.value)}
          className="rounded-xl border border-white/[0.08] bg-[#0b241c] px-4 py-2 text-xs text-white outline-none"
        >
          {PERIODOS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        {/* LISTA */}
        <div className="space-y-3">
          {filtrados.map((reporte) => (
            <button
              key={reporte.id}
              onClick={() => setIdSeleccionado(reporte.id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                idSeleccionado === reporte.id
                  ? "border-emerald-400/30 bg-emerald-500/[0.07]"
                  : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
              }`}
            >
              <p className="text-sm font-black text-white/85">{reporte.titulo}</p>
              <p className="mt-1 text-[11px] text-white/35">{reporte.descripcion}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {reporte.resumen.map(([nombre, valor]) => (
                  <span key={nombre} className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/55">
                    {nombre}: {valor}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* VISTA PREVIA */}
        <aside className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          {seleccionado ? (
            <>
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                Vista previa · {periodo}
              </p>
              <h2 className="mt-2 text-lg font-black">{seleccionado.titulo}</h2>

              <div className="mt-4 space-y-2">
                {seleccionado.resumen.map(([nombre, valor]) => (
                  <div key={nombre} className="flex justify-between rounded-xl bg-white/[0.035] p-3 text-xs">
                    <span className="text-white/40">{nombre}</span>
                    <b>{valor}</b>
                  </div>
                ))}
              </div>

              <div className="mt-4 max-h-72 overflow-auto rounded-xl border border-white/[0.06]">
                <table className="w-full text-left text-[9px]">
                  <thead className="sticky top-0 bg-[#0b241c] text-white/40">
                    <tr>
                      {seleccionado.columnas.map((c) => (
                        <th key={c} className="px-2 py-2 font-black">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {seleccionado.filas.slice(0, 50).map((fila, i) => (
                      <tr key={i} className="border-t border-white/[0.05]">
                        {fila.map((celda, j) => (
                          <td key={j} className="px-2 py-2 text-white/70">{celda}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>

                {seleccionado.filas.length === 0 && (
                  <p className="p-4 text-center text-xs text-white/40">Sin registros en este periodo.</p>
                )}
              </div>

              <button
                onClick={() => descargarCsv(seleccionado)}
                disabled={seleccionado.filas.length === 0}
                className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400 disabled:opacity-50"
              >
                Descargar CSV (Excel) ↓
              </button>
            </>
          ) : (
            <p className="text-xs text-white/40">Selecciona un reporte.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
