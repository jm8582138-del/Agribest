import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL, apiFetch } from "../api";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  nombreCultivo,
  type ParcelaApi,
} from "../datos";

// Expediente de una parcela con todo lo registrado sobre ella.

type Registro = Record<string, unknown> & {
  id: number;
  createdAt: string;
  parcelId: number;
};

type Actividad = {
  clave: string;
  nombre: string;
  fecha: string;
  estado: string;
};

const t = (v: unknown) => (v === null || v === undefined ? "" : String(v));

const urlImagen = (url: string) =>
  url.startsWith("/uploads/") ? `${API_URL}${url}` : url;

export default function ParcelaDetallePage() {
  const { id } = useParams();
  const parcelId = Number(id);

  const [pestana, setPestana] = useState("Resumen");
  const [parcela, setParcela] = useState<ParcelaApi | null>(null);
  const [diagnosticos, setDiagnosticos] = useState<Registro[]>([]);
  const [alertas, setAlertas] = useState<Registro[]>([]);
  const [aplicaciones, setAplicaciones] = useState<Registro[]>([]);
  const [recomendaciones, setRecomendaciones] = useState<Registro[]>([]);
  const [evidencias, setEvidencias] = useState<Registro[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    let cancelado = false;
    const rutas = ["parcels", "diagnoses", "alerts", "applications", "recommendations", "evidences"];

    Promise.all(rutas.map((r) => apiFetch(r)))
      .then(async (respuestas) => {
        const fallida = respuestas.find((r) => !r.ok);
        if (fallida) throw new Error(await leerError(fallida));
        return Promise.all(respuestas.map((r) => r.json()));
      })
      .then(([pa, di, al, ap, re, ev]) => {
        if (cancelado) return;
        const deParcela = (lista: Registro[]) => lista.filter((x) => x.parcelId === parcelId);

        setParcela((pa as ParcelaApi[]).find((p) => p.id === parcelId) ?? null);
        setDiagnosticos(deParcela(di));
        setAlertas(deParcela(al));
        setAplicaciones(deParcela(ap));
        setRecomendaciones(deParcela(re));
        setEvidencias(deParcela(ev));
      })
      .catch((e) => {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudo cargar la parcela."));
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [parcelId]);

  const abiertos = [
    ...diagnosticos.filter((d) => d.status !== "resolved"),
    ...alertas.filter((a) => a.status !== "resolved"),
  ];

  const estado = abiertos.some((x) => x.severity === "Alta")
    ? { texto: "Requiere atención", clase: "border-red-400/20 bg-red-500/10 text-red-300" }
    : abiertos.length > 0
      ? { texto: "En seguimiento", clase: "border-yellow-400/20 bg-yellow-500/10 text-yellow-300" }
      : { texto: "Estable", clase: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" };

  const actividades: Actividad[] = [
    ...diagnosticos.map((d) => ({
      clave: `d${d.id}`,
      nombre: `Diagnóstico: ${t(d.problemDescription)}`,
      fecha: d.createdAt,
      estado: d.status === "resolved" ? "Completada" : "Abierto",
    })),
    ...alertas.map((a) => ({
      clave: `a${a.id}`,
      nombre: `Alerta: ${t(a.title)}`,
      fecha: a.createdAt,
      estado: a.status === "resolved" ? "Completada" : "Abierta",
    })),
    ...recomendaciones.map((r) => ({
      clave: `r${r.id}`,
      nombre: `Recomendación: ${t(r.objective) || t(r.product)}`,
      fecha: r.createdAt,
      estado: r.status === "completed" ? "Completada" : "Pendiente",
    })),
    ...aplicaciones.map((a) => ({
      clave: `p${a.id}`,
      nombre: `Aplicación: ${t(a.product)}`,
      fecha: t(a.applicationDate),
      estado: a.completed ? "Completada" : "Programada",
    })),
    ...evidencias.map((e) => ({
      clave: `e${e.id}`,
      nombre: "Evidencia fotográfica",
      fecha: e.createdAt,
      estado: "Completada",
    })),
  ].sort((a, b) => b.fecha.localeCompare(a.fecha));

  if (cargando) {
    return <div className="min-h-screen bg-[#061b15] p-8 text-xs text-white/50">Cargando parcela...</div>;
  }

  if (!parcela) {
    return (
      <div className="min-h-screen bg-[#061b15] p-8 text-white">
        <Link to="/ingeniero/parcelas" className="text-xs font-black text-emerald-300">
          ← Volver a parcelas
        </Link>
        <p className="mt-6 text-sm">{mensaje || "La parcela no existe."}</p>
      </div>
    );
  }

  const cultivos = parcela.plantings ?? [];

  const datosPrincipales: [string, string][] = [
    ["Ubicación", parcela.location || "Sin ubicación"],
    ["Superficie", parcela.area ? `${parcela.area} ha` : "Sin dato"],
    ["Tipo de riego", parcela.irrigationType || "Sin dato"],
    ["Tipo de suelo", parcela.soilType || "Sin dato"],
  ];

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      <div className="mb-6">
        <Link
          to="/ingeniero/parcelas"
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-emerald-300/60 transition hover:text-emerald-300"
        >
          ← Volver a parcelas
        </Link>
      </div>

      {/* ENCABEZADO */}
      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
              Expediente de parcela · ID {parcela.id}
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight">{parcela.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-white/40">
              <span>{parcela.producer?.name ?? "Sin productor"}</span>
              <span>•</span>
              <span>{cultivos.map((c) => c.crop).join(", ") || "Sin cultivo"}</span>
            </div>
          </div>

          <span className={`w-fit rounded-full border px-4 py-2 text-[9px] font-black ${estado.clase}`}>
            ● {estado.texto}
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {datosPrincipales.map(([nombre, valor]) => (
            <div key={nombre} className="rounded-2xl bg-white/[0.035] p-4">
              <p className="text-[8px] font-black uppercase text-white/25">{nombre}</p>
              <p className="mt-2 text-xs font-bold text-white/70">{valor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PESTAÑAS */}
      <div className="mt-5 flex gap-2">
        {["Resumen", "Monitoreo", "Actividades"].map((item) => (
          <button
            key={item}
            onClick={() => setPestana(item)}
            className={`rounded-xl px-4 py-2.5 text-[10px] font-black transition ${
              pestana === item
                ? "bg-emerald-500 text-[#061b15]"
                : "border border-white/[0.08] bg-white/[0.025] text-white/45 hover:bg-white/[0.06]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {pestana === "Resumen" && (
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <h2 className="font-black">Cultivos</h2>
            <div className="mt-4 space-y-3">
              {cultivos.length === 0 && <p className="text-xs text-white/40">Sin cultivos registrados.</p>}
              {cultivos.map((c) => (
                <div key={c.id} className="rounded-2xl bg-white/[0.035] p-4 text-xs">
                  <p className="font-black">{nombreCultivo(c)}</p>
                  <p className="mt-1 text-white/40">
                    Siembra: {formatearFecha(c.plantingDate)} · Etapa: {c.phenologicalStage || "Sin dato"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <h2 className="font-black">Casos abiertos</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              {[
                ["Diagnósticos", diagnosticos.filter((d) => d.status !== "resolved").length, "/ingeniero/diagnostico"],
                ["Alertas", alertas.filter((a) => a.status !== "resolved").length, "/ingeniero/alertas"],
                ["Recomendaciones", recomendaciones.filter((r) => r.status !== "completed").length, "/ingeniero/recomendaciones"],
                ["Aplicaciones programadas", aplicaciones.filter((a) => !a.completed).length, "/ingeniero/aplicaciones"],
              ].map(([nombre, total, ruta]) => (
                <Link
                  key={String(nombre)}
                  to={String(ruta)}
                  className="rounded-2xl bg-white/[0.035] p-4 transition hover:bg-white/[0.07]"
                >
                  <p className="text-2xl font-black">{total}</p>
                  <p className="mt-1 text-[9px] text-white/40">{nombre}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {pestana === "Monitoreo" && (
        <div className="mt-5 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <h2 className="font-black">Evidencias fotográficas</h2>
          {evidencias.length === 0 ? (
            <p className="mt-4 text-xs text-white/40">
              Sin fotografías. Súbelas desde la pantalla Monitoreo.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {evidencias.map((e) => (
                <a
                  key={e.id}
                  href={urlImagen(t(e.fileUrl))}
                  target="_blank"
                  rel="noreferrer"
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black/20"
                >
                  <img src={urlImagen(t(e.fileUrl))} alt={t(e.description) || "Evidencia"} className="h-36 w-full object-cover" />
                  <p className="p-2 text-[9px] text-white/50">
                    {formatearFecha(t(e.capturedAt) || e.createdAt)}
                    {e.description ? ` · ${t(e.description)}` : ""}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {pestana === "Actividades" && (
        <div className="mt-5 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <h2 className="font-black">Historial de actividades</h2>
          <div className="mt-4 space-y-2">
            {actividades.length === 0 && <p className="text-xs text-white/40">Sin actividades registradas.</p>}
            {actividades.map((a) => (
              <div key={a.clave} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.035] p-3 text-xs">
                <div>
                  <p className="font-bold text-white/80">{a.nombre}</p>
                  <p className="text-[9px] text-white/35">{formatearFecha(a.fecha)}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[8px] font-black ${
                  a.estado === "Completada" ? "bg-emerald-400/10 text-emerald-300" : "bg-yellow-400/10 text-yellow-300"
                }`}>
                  {a.estado}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
