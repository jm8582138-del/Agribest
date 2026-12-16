import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Circle, MapContainer, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { apiFetch } from "../api";
import { useAuth } from "../context/AuthContext";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  obtenerCoordenadas,
  type ParcelaApi,
} from "../datos";

// =====================================
// TIPOS
// =====================================

type AlertaApi = {
  id: number;
  title: string;
  type: string;
  severity: string;
  status: string;
  createdAt: string;
  parcelId: number;
  parcel?: ParcelaApi | null;
};

type DiagnosticoApi = {
  id: number;
  severity: string;
  status: string;
  parcelId: number;
};

type AplicacionApi = {
  id: number;
  product?: string | null;
  method?: string | null;
  dose?: string | null;
  applicationDate: string;
  completed: boolean;
  parcel?: ParcelaApi | null;
};

type RecomendacionApi = {
  id: number;
  objective?: string | null;
  status: string;
  createdAt: string;
  parcel?: ParcelaApi | null;
};

type Clima = {
  temperatura: number;
  humedad: number;
  viento: number;
  lluvia: number;
  dias: { fecha: string; maxima: number; minima: number; lluvia: number }[];
};

type EstadoParcela = "Atención" | "Seguimiento" | "Estable";

const colorEstado: Record<EstadoParcela, string> = {
  Atención: "#e95d4f",
  Seguimiento: "#d0b832",
  Estable: "#39a95a",
};

// Centro por defecto si ninguna parcela tiene coordenadas (Durango)
const CENTRO_DEFECTO: [number, number] = [24.032, -104.665];

function Tarjeta({
  titulo,
  valor,
  detalle,
  icono,
  color,
}: {
  titulo: string;
  valor: React.ReactNode;
  detalle?: string;
  icono: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}
      >
        {icono}
      </div>
      <p className="mt-4 text-xs font-semibold text-white/45">{titulo}</p>
      <p className="mt-1 text-3xl font-black">{valor}</p>
      {detalle && (
        <p className="mt-1 truncate text-[10px] text-white/35">{detalle}</p>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { nombre } = useAuth();

  const [parcelas, setParcelas] = useState<ParcelaApi[]>([]);
  const [alertas, setAlertas] = useState<AlertaApi[]>([]);
  const [diagnosticos, setDiagnosticos] = useState<DiagnosticoApi[]>([]);
  const [aplicaciones, setAplicaciones] = useState<AplicacionApi[]>([]);
  const [recomendaciones, setRecomendaciones] = useState<RecomendacionApi[]>([]);
  const [clima, setClima] = useState<Clima | null>(null);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  // =====================================
  // CARGAR DATOS
  // =====================================

  useEffect(() => {
    let cancelado = false;

    const cargar = async () => {
      try {
        const rutas = ["parcels", "alerts", "diagnoses", "applications", "recommendations"];
        const respuestas = await Promise.all(rutas.map((r) => apiFetch(r)));
        const fallida = respuestas.find((r) => !r.ok);
        if (fallida) throw new Error(await leerError(fallida));

        const [pa, al, di, ap, re] = await Promise.all(respuestas.map((r) => r.json()));
        if (cancelado) return;

        setParcelas(pa);
        setAlertas(al);
        setDiagnosticos(di);
        setAplicaciones(ap);
        setRecomendaciones(re);
      } catch (e) {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudo cargar el resumen."));
      } finally {
        if (!cancelado) setCargando(false);
      }
    };

    void cargar();

    return () => {
      cancelado = true;
    };
  }, []);

  // Parcelas con coordenadas y su estado según alertas y diagnósticos abiertos
  const parcelasMapa = useMemo(() => {
    return parcelas
      .map((parcela) => {
        const coordenadas = obtenerCoordenadas(parcela.location);
        if (!coordenadas) return null;

        const abiertas = [
          ...alertas.filter((a) => a.parcelId === parcela.id && a.status !== "resolved"),
          ...diagnosticos.filter((d) => d.parcelId === parcela.id && d.status !== "resolved"),
        ];

        const estado: EstadoParcela = abiertas.some((x) => x.severity === "Alta")
          ? "Atención"
          : abiertas.length > 0
            ? "Seguimiento"
            : "Estable";

        // Radio aproximado de un círculo con la superficie de la parcela
        const radio = parcela.area ? Math.sqrt((parcela.area * 10000) / Math.PI) : 80;

        return { parcela, coordenadas, estado, radio, abiertas: abiertas.length };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [parcelas, alertas, diagnosticos]);

  const centro = parcelasMapa[0]?.coordenadas ?? CENTRO_DEFECTO;
  const [latCentro, lngCentro] = centro;

  // Clima real de la zona de la primera parcela (Open-Meteo, sin clave)
  useEffect(() => {
    if (cargando) return;

    let cancelado = false;
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latCentro}&longitude=${lngCentro}` +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation_probability" +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
      "&timezone=auto&forecast_days=4";

    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelado || !d?.current) return;
        setClima({
          temperatura: Math.round(d.current.temperature_2m),
          humedad: Math.round(d.current.relative_humidity_2m),
          viento: Math.round(d.current.wind_speed_10m),
          lluvia: Math.round(d.current.precipitation_probability ?? 0),
          dias: (d.daily.time as string[]).map((fecha, i) => ({
            fecha,
            maxima: Math.round(d.daily.temperature_2m_max[i]),
            minima: Math.round(d.daily.temperature_2m_min[i]),
            lluvia: Math.round(d.daily.precipitation_probability_max[i] ?? 0),
          })),
        });
      })
      .catch(() => undefined);

    return () => {
      cancelado = true;
    };
  }, [cargando, latCentro, lngCentro]);

  // =====================================
  // INDICADORES
  // =====================================

  const superficieTotal = parcelas.reduce((t, p) => t + (p.area ?? 0), 0);

  const superficiePorCultivo = useMemo(() => {
    const mapa = new Map<string, number>();

    parcelas.forEach((p) => {
      const cultivos = p.plantings?.length ? p.plantings : [{ crop: "Sin cultivo" }];
      const parte = (p.area ?? 0) / cultivos.length;
      cultivos.forEach((c) => mapa.set(c.crop, (mapa.get(c.crop) ?? 0) + parte));
    });

    return [...mapa.entries()].sort((a, b) => b[1] - a[1]);
  }, [parcelas]);

  const nombresCultivos = [
    ...new Set(parcelas.flatMap((p) => p.plantings?.map((c) => c.crop) ?? [])),
  ];

  const alertasAbiertas = alertas.filter((a) => a.status !== "resolved");

  const pendientes = [
    ...aplicaciones
      .filter((a) => !a.completed)
      .map((a) => ({
        clave: `ap-${a.id}`,
        fecha: a.applicationDate,
        icono: "🧪",
        titulo: `Aplicar ${a.product ?? "producto"}`,
        detalle: `${a.parcel?.name ?? ""}${a.dose ? ` · ${a.dose}` : ""}`,
        ruta: "/ingeniero/aplicaciones",
      })),
    ...recomendaciones
      .filter((r) => r.status !== "completed")
      .map((r) => ({
        clave: `re-${r.id}`,
        fecha: r.createdAt,
        icono: "✅",
        titulo: r.objective ?? "Recomendación pendiente",
        detalle: r.parcel?.name ?? "",
        ruta: "/ingeniero/recomendaciones",
      })),
  ]
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
    .slice(0, 5);

  const hoy = new Date().toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const saludo = (() => {
    const hora = new Date().getHours();
    if (hora < 12) return "Buenos días";
    if (hora < 19) return "Buenas tardes";
    return "Buenas noches";
  })();

  return (
    <div className="min-h-screen bg-[#061b15] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[20%] top-0 h-[500px] w-[500px] rounded-full bg-emerald-900/20 blur-[140px]" />
        <div className="absolute right-0 top-[30%] h-[500px] w-[500px] rounded-full bg-green-800/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-[1700px] p-5 lg:p-7">
        {/* CABECERA */}
        <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <h1 className="text-2xl font-black tracking-tight lg:text-3xl">
              {saludo}{nombre ? `, ${nombre}` : ""} 🌿
            </h1>
            <p className="mt-1 text-sm text-emerald-100/50">
              Resumen de tu operación agrícola · {hoy}
            </p>
          </div>
        </div>

        {cargando && <p className="mb-4 text-xs text-white/50">Cargando resumen...</p>}

        {mensaje && (
          <p className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
            {mensaje}
          </p>
        )}

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0">
            {/* KPIs */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <Tarjeta titulo="Parcelas" valor={parcelas.length} icono="◈" color="bg-emerald-500/15 text-emerald-300" detalle={`${parcelasMapa.length} con ubicación`} />
              <Tarjeta
                titulo="Superficie total"
                valor={
                  <>
                    {superficieTotal.toFixed(1)}
                    <span className="ml-1 text-base font-bold text-white/45">ha</span>
                  </>
                }
                icono="◫"
                color="bg-blue-500/15 text-blue-300"
              />
              <Tarjeta titulo="Cultivos" valor={nombresCultivos.length} icono="❧" color="bg-lime-500/15 text-lime-300" detalle={nombresCultivos.join(" · ") || "Sin cultivos"} />
              <Tarjeta titulo="Alertas abiertas" valor={alertasAbiertas.length} icono="!" color="bg-red-500/15 text-red-300" detalle={`${alertasAbiertas.filter((a) => a.severity === "Alta").length} de prioridad alta`} />
            </div>

            {/* MAPA */}
            <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b2b20] shadow-2xl">
              <div className="flex flex-col gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-black">Mapa de parcelas</h2>
                  <p className="text-[10px] text-white/35">
                    Color según alertas y diagnósticos abiertos
                  </p>
                </div>

                <div className="flex gap-3 text-[9px] font-bold text-white/60">
                  {(Object.keys(colorEstado) as EstadoParcela[]).map((estado) => (
                    <span key={estado} className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full" style={{ background: colorEstado[estado] }} />
                      {estado}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative h-[420px]">
                {!cargando && (
                  <MapContainer
                    key={`${latCentro},${lngCentro}`}
                    center={centro}
                    zoom={14}
                    scrollWheelZoom
                    className="h-full w-full"
                  >
                    <TileLayer
                      attribution="&copy; OpenStreetMap"
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {parcelasMapa.map(({ parcela, coordenadas, estado, radio, abiertas }) => (
                      <Circle
                        key={parcela.id}
                        center={coordenadas}
                        radius={radio}
                        pathOptions={{
                          color: colorEstado[estado],
                          fillColor: colorEstado[estado],
                          fillOpacity: 0.45,
                          weight: 2,
                        }}
                      >
                        <Popup>
                          <strong>{parcela.name}</strong>
                          <br />
                          Productor: {parcela.producer?.name ?? "—"}
                          <br />
                          Cultivo: {parcela.plantings?.map((c) => c.crop).join(", ") || "—"}
                          <br />
                          Superficie: {parcela.area ?? "—"} ha
                          <br />
                          Casos abiertos: {abiertas}
                          <br />
                          <Link to={`/ingeniero/parcelas/${parcela.id}`}>Ver parcela →</Link>
                        </Popup>
                      </Circle>
                    ))}
                  </MapContainer>
                )}

                {!cargando && parcelasMapa.length === 0 && (
                  <div className="absolute inset-x-4 bottom-4 z-[500] rounded-xl bg-black/70 p-3 text-center text-xs text-white/80">
                    Ninguna parcela tiene coordenadas. En Parcelas escribe la ubicación como
                    "latitud,longitud" para verlas aquí.
                  </div>
                )}
              </div>
            </div>

            {/* SUPERFICIE POR CULTIVO */}
            <div className="mt-5 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
              <h3 className="font-black">Superficie por cultivo</h3>
              <p className="mt-1 text-[10px] text-white/30">Hectáreas registradas</p>

              <div className="mt-5 space-y-4">
                {superficiePorCultivo.length === 0 && (
                  <p className="text-xs text-white/40">Aún no hay parcelas registradas.</p>
                )}

                {superficiePorCultivo.map(([cultivo, hectareas]) => (
                  <div key={cultivo}>
                    <div className="flex justify-between text-[10px]">
                      <span className="text-white/60">{cultivo}</span>
                      <b>{hectareas.toFixed(1)} ha</b>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{
                          width: `${superficieTotal > 0 ? (hectareas / superficieTotal) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA */}
          <div className="space-y-5">
            {/* CLIMA */}
            <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-sky-900/30 to-white/[0.03] p-5">
              <p className="text-[9px] font-black uppercase tracking-wider text-white/35">
                Clima actual de la zona
              </p>

              {clima ? (
                <>
                  <p className="mt-2 text-4xl font-black">{clima.temperatura}°</p>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[9px]">
                    <div className="rounded-xl bg-white/[0.05] p-2">
                      <p className="text-white/35">Humedad</p>
                      <b>{clima.humedad}%</b>
                    </div>
                    <div className="rounded-xl bg-white/[0.05] p-2">
                      <p className="text-white/35">Viento</p>
                      <b>{clima.viento} km/h</b>
                    </div>
                    <div className="rounded-xl bg-white/[0.05] p-2">
                      <p className="text-white/35">Lluvia</p>
                      <b>{clima.lluvia}%</b>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[9px]">
                    {clima.dias.map((dia) => (
                      <div key={dia.fecha}>
                        <p className="text-white/40">
                          {new Date(`${dia.fecha}T12:00:00`).toLocaleDateString("es-MX", { weekday: "short" })}
                        </p>
                        <p className="mt-1 font-black">{dia.maxima}°/{dia.minima}°</p>
                        <p className="text-sky-300">{dia.lluvia}%</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-3 text-xs text-white/40">Consultando el clima...</p>
              )}
            </div>

            {/* PENDIENTES */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
              <h3 className="font-black">Actividades pendientes</h3>

              <div className="mt-4 space-y-3">
                {pendientes.length === 0 && (
                  <p className="text-xs text-white/40">No hay actividades pendientes.</p>
                )}

                {pendientes.map((p) => (
                  <Link
                    key={p.clave}
                    to={p.ruta}
                    className="flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3 transition hover:bg-white/[0.06]"
                  >
                    <span className="text-lg">{p.icono}</span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-black">{p.titulo}</p>
                      <p className="text-[9px] text-white/35">
                        {p.detalle} · {formatearFecha(p.fecha)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ALERTAS */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-black">Alertas recientes</h3>
                <Link to="/ingeniero/alertas" className="text-[10px] font-black text-emerald-300">
                  Ver todas
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {alertasAbiertas.length === 0 && (
                  <p className="text-xs text-white/40">Sin alertas abiertas.</p>
                )}

                {alertasAbiertas.slice(0, 4).map((alerta) => (
                  <div
                    key={alerta.id}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3"
                  >
                    <div className="flex justify-between text-[9px] text-white/35">
                      <span>{alerta.parcel?.name}</span>
                      <span>{formatearFecha(alerta.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-xs font-black">{alerta.title}</p>
                    <p
                      className={`mt-1 text-[9px] font-black ${
                        alerta.severity === "Alta"
                          ? "text-red-300"
                          : alerta.severity === "Media"
                            ? "text-yellow-300"
                            : "text-emerald-300"
                      }`}
                    >
                      Prioridad {alerta.severity}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
