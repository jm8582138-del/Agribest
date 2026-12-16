import { useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

type Parcela = {
  id: number;
  nombre: string;
  cultivo: string;
  superficie: number;
  estado: "Excelente" | "Buena" | "Atención";
  ndvi: number;
  color: string;
  posiciones: [number, number][];
};

const parcelas: Parcela[] = [
  {
    id: 1,
    nombre: "La Palma",
    cultivo: "Maíz",
    superficie: 12.4,
    estado: "Excelente",
    ndvi: 0.82,
    color: "#39a95a",
    posiciones: [
      [24.032, -104.681],
      [24.035, -104.676],
      [24.031, -104.672],
      [24.027, -104.676],
      [24.028, -104.682],
    ],
  },
  {
    id: 2,
    nombre: "El Rosario",
    cultivo: "Maíz",
    superficie: 18.6,
    estado: "Buena",
    ndvi: 0.68,
    color: "#d0b832",
    posiciones: [
      [24.034, -104.671],
      [24.038, -104.664],
      [24.033, -104.658],
      [24.027, -104.664],
      [24.029, -104.671],
    ],
  },
  {
    id: 3,
    nombre: "San Miguel",
    cultivo: "Chile",
    superficie: 9.2,
    estado: "Atención",
    ndvi: 0.39,
    color: "#e95d4f",
    posiciones: [
      [24.039, -104.659],
      [24.043, -104.653],
      [24.037, -104.648],
      [24.032, -104.654],
    ],
  },
  {
    id: 4,
    nombre: "Los Pinos",
    cultivo: "Frijol",
    superficie: 14.3,
    estado: "Excelente",
    ndvi: 0.79,
    color: "#43a765",
    posiciones: [
      [24.027, -104.677],
      [24.031, -104.671],
      [24.026, -104.665],
      [24.021, -104.670],
      [24.022, -104.676],
    ],
  },
  {
    id: 5,
    nombre: "Santa Elena",
    cultivo: "Maíz",
    superficie: 11.1,
    estado: "Buena",
    ndvi: 0.71,
    color: "#4ca966",
    posiciones: [
      [24.027, -104.661],
      [24.032, -104.655],
      [24.027, -104.649],
      [24.022, -104.654],
    ],
  },
];

function MapCenterButton() {
  const map = useMap();

  return (
    <button
      onClick={() => map.setView([24.032, -104.665], 14)}
      className="absolute bottom-4 left-4 z-[500] flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#0b3024]/90 text-white shadow-xl backdrop-blur transition hover:bg-emerald-700"
      title="Centrar mapa"
    >
      ⌖
    </button>
  );
}

function MiniIcon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${className}`}
    >
      {children}
    </div>
  );
}

export default function DashboardPage() {
  const [capa, setCapa] = useState("NDVI");

  const superficieTotal = useMemo(
    () => parcelas.reduce((total, parcela) => total + parcela.superficie, 0),
    [],
  );

  const cultivos = new Set(parcelas.map((p) => p.cultivo)).size;

  return (
    <div className="min-h-screen bg-[#061b15] text-white">
      {/* Fondo */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[20%] top-0 h-[500px] w-[500px] rounded-full bg-emerald-900/20 blur-[140px]" />
        <div className="absolute right-0 top-[30%] h-[500px] w-[500px] rounded-full bg-green-800/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-[1700px] p-5 lg:p-7">
        {/* CABECERA */}
        <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black tracking-tight text-white lg:text-3xl">
                Buenos días, Ing. Daniel
              </h1>

              <span className="text-2xl">🌿</span>
            </div>

            <p className="mt-1 text-sm text-emerald-100/50">
              Aquí está el resumen de tu operación agrícola.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-bold text-white/80 backdrop-blur transition hover:bg-white/[0.08]">
              📅 20 Jun 2026 — 26 Jun 2026
              <span className="ml-4 text-white/40">⌄</span>
            </button>
          </div>
        </div>

        {/* CONTENIDO PRINCIPAL */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0">
            {/* KPIs */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <MiniIcon className="bg-emerald-500/15 text-emerald-300">
                    ◈
                  </MiniIcon>

                  <span className="text-[10px] font-bold text-emerald-300">
                    ↑ 2 este mes
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-white/45">
                  Parcelas
                </p>

                <p className="mt-1 text-3xl font-black">24</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <MiniIcon className="bg-blue-500/15 text-blue-300">
                    ◫
                  </MiniIcon>

                  <span className="text-[10px] font-bold text-emerald-300">
                    ↑ 8.4 ha
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-white/45">
                  Superficie total
                </p>

                <p className="mt-1 text-3xl font-black">
                  {superficieTotal.toFixed(1)}
                  <span className="ml-1 text-base font-bold text-white/45">
                    ha
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <MiniIcon className="bg-lime-500/15 text-lime-300">
                    ❧
                  </MiniIcon>

                  <span className="text-[10px] font-bold text-white/40">
                    Activos
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-white/45">
                  Cultivos en desarrollo
                </p>

                <p className="mt-1 text-3xl font-black">{cultivos}</p>

                <p className="mt-1 text-[10px] text-white/35">
                  Maíz · Frijol · Chile
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 shadow-xl shadow-black/10 backdrop-blur">
                <div className="flex items-center justify-between">
                  <MiniIcon className="bg-emerald-500/15 text-emerald-300">
                    ♥
                  </MiniIcon>

                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-black text-emerald-300">
                    BUENA
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-white/45">
                  Salud general
                </p>

                <p className="mt-1 text-3xl font-black">
                  86
                  <span className="text-sm font-bold text-white/35">
                    /100
                  </span>
                </p>
              </div>
            </div>

            {/* MAPA */}
            <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b2b20] shadow-2xl">
              <div className="flex flex-col gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-black">
                    Mapa de parcelas
                  </h2>

                  <p className="mt-0.5 text-[11px] text-white/40">
                    Vista general de tus unidades productivas
                  </p>
                </div>

                <div className="flex overflow-hidden rounded-xl border border-white/10 bg-black/10">
                  {["NDVI", "NDRE", "Humedad", "Salud"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setCapa(item)}
                      className={`px-4 py-2 text-[10px] font-black transition ${
                        capa === item
                          ? "bg-emerald-300 text-[#062118]"
                          : "text-white/55 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  ))}

                  <button className="px-3 text-white/60 hover:bg-white/10">
                    ⛶
                  </button>
                </div>
              </div>

              <div className="relative h-[420px]">
                <MapContainer
                  center={[24.032, -104.665]}
                  zoom={14}
                  scrollWheelZoom={true}
                  className="h-full w-full"
                  zoomControl={false}
                >
                  <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {parcelas.map((parcela) => (
                    <Polygon
                      key={parcela.id}
                      positions={parcela.posiciones}
                      pathOptions={{
                        color: parcela.color,
                        fillColor: parcela.color,
                        fillOpacity:
                          capa === "NDVI"
                            ? 0.45
                            : capa === "Humedad"
                              ? 0.3
                              : 0.4,
                        weight: 2,
                      }}
                    >
                      <Popup>
                        <div className="min-w-[180px]">
                          <strong>{parcela.nombre}</strong>

                          <div className="mt-2 text-sm">
                            <div>
                              Cultivo: <b>{parcela.cultivo}</b>
                            </div>

                            <div>
                              Superficie: <b>{parcela.superficie} ha</b>
                            </div>

                            <div>
                              NDVI: <b>{parcela.ndvi}</b>
                            </div>

                            <div>
                              Estado: <b>{parcela.estado}</b>
                            </div>
                          </div>
                        </div>
                      </Popup>
                    </Polygon>
                  ))}

                  <MapCenterButton />
                </MapContainer>

                {/* Etiquetas sobre el mapa */}
                <div className="pointer-events-none absolute inset-0 z-[400]">
                  <div className="absolute left-[24%] top-[25%] rounded-full border border-white/10 bg-[#0b3525]/90 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-300">🌿</span>

                      <div>
                        <p className="text-[10px] font-black">
                          La Palma
                        </p>
                        <p className="text-[8px] text-white/50">
                          12.4 ha
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-[45%] top-[36%] rounded-full border border-white/10 bg-[#4a4218]/95 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-300">🌱</span>

                      <div>
                        <p className="text-[10px] font-black">
                          El Rosario
                        </p>
                        <p className="text-[8px] text-white/50">
                          18.6 ha
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute right-[14%] top-[28%] rounded-full border border-red-400/20 bg-[#3b211e]/95 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="text-red-300">⚠</span>

                      <div>
                        <p className="text-[10px] font-black">
                          San Miguel
                        </p>
                        <p className="text-[8px] text-white/50">
                          9.2 ha
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-[32%] bottom-[23%] rounded-full border border-white/10 bg-[#0b3525]/90 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-300">🌿</span>

                      <div>
                        <p className="text-[10px] font-black">
                          Los Pinos
                        </p>
                        <p className="text-[8px] text-white/50">
                          14.3 ha
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute right-[25%] bottom-[24%] rounded-full border border-white/10 bg-[#0b3525]/90 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-300">🌿</span>

                      <div>
                        <p className="text-[10px] font-black">
                          Santa Elena
                        </p>
                        <p className="text-[8px] text-white/50">
                          11.1 ha
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* LEYENDA */}
                <div className="absolute bottom-4 right-4 z-[500] rounded-2xl border border-white/10 bg-[#0a291f]/95 p-4 shadow-2xl backdrop-blur">
                  <p className="text-[9px] font-black text-white/60">
                    Índice de vegetación ({capa})
                  </p>

                  <div className="mt-3 h-2 w-44 rounded-full bg-gradient-to-r from-red-500 via-yellow-300 to-emerald-500" />

                  <div className="mt-1 flex justify-between text-[8px] text-white/40">
                    <span>0.0</span>
                    <span>0.2</span>
                    <span>0.4</span>
                    <span>0.6</span>
                    <span>0.8</span>
                    <span>1.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* GRÁFICAS */}
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* Salud */}
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black">
                      Salud de cultivos
                    </h3>

                    <p className="text-[10px] text-white/35">
                      Estado general
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-5">
                  <div
                    className="flex h-32 w-32 items-center justify-center rounded-full"
                    style={{
                      background:
                        "conic-gradient(#69b86b 0 40%, #a7d96b 40% 75%, #f1d04b 75% 90%, #e86659 90% 100%)",
                    }}
                  >
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#0b2b20]">
                      <span className="text-2xl font-black">86</span>
                      <span className="text-[9px] text-white/40">
                        Índice general
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-white/50">
                        Excelente
                      </span>
                      <b className="text-[10px]">35%</b>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-lime-300" />
                      <span className="text-[10px] text-white/50">
                        Buena
                      </span>
                      <b className="text-[10px]">40%</b>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-yellow-300" />
                      <span className="text-[10px] text-white/50">
                        Regular
                      </span>
                      <b className="text-[10px]">15%</b>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="text-[10px] text-white/50">
                        Mala
                      </span>
                      <b className="text-[10px]">10%</b>
                    </div>
                  </div>
                </div>
              </div>

              {/* Superficie */}
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
                <h3 className="font-black">
                  Superficie por cultivo
                </h3>

                <p className="text-[10px] text-white/35">
                  Distribución actual
                </p>

                <div className="mt-6 flex items-center justify-center">
                  <div
                    className="flex h-36 w-36 items-center justify-center rounded-full"
                    style={{
                      background:
                        "conic-gradient(#f1cf4d 0 36%, #a9cf5d 36% 62%, #ef8a4d 62% 81%, #aeb4b1 81% 91%, #58a979 91% 100%)",
                    }}
                  >
                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#0b2b20]">
                      <span className="text-xl font-black">
                        {superficieTotal.toFixed(1)}
                      </span>
                      <span className="text-[9px] text-white/40">
                        ha total
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {[
                    ["Maíz", "45.2 ha"],
                    ["Frijol", "32.8 ha"],
                    ["Chile", "23.6 ha"],
                    ["Sorgo", "12.5 ha"],
                  ].map(([nombre, cantidad]) => (
                    <div
                      key={nombre}
                      className="rounded-xl bg-white/[0.04] px-3 py-2"
                    >
                      <p className="text-[9px] text-white/40">
                        {nombre}
                      </p>

                      <p className="text-xs font-black">
                        {cantidad}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tendencia */}
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-black">
                      Tendencia NDVI
                    </h3>

                    <p className="text-[10px] text-white/35">
                      Comportamiento del cultivo
                    </p>
                  </div>

                  <button className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[9px] text-white/50">
                    El Rosario ⌄
                  </button>
                </div>

                <div className="relative mt-6 h-36">
                  {/* líneas */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div
                        key={item}
                        className="border-t border-white/[0.05]"
                      />
                    ))}
                  </div>

                  {/* gráfica */}
                  <svg
                    viewBox="0 0 400 140"
                    className="absolute inset-0 h-full w-full overflow-visible"
                  >
                    <polyline
                      points="10,50 90,60 170,72 250,66 330,70 390,55"
                      fill="none"
                      stroke="#75c878"
                      strokeWidth="3"
                    />

                    <polyline
                      points="10,57 90,62 170,66 250,68 330,65 390,60"
                      fill="none"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />

                    {[
                      [10, 50],
                      [90, 60],
                      [170, 72],
                      [250, 66],
                      [330, 70],
                      [390, 55],
                    ].map(([x, y], index) => (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#75c878"
                      />
                    ))}
                  </svg>
                </div>

                <div className="mt-2 flex justify-between text-[9px] text-white/30">
                  <span>20 Jun</span>
                  <span>22 Jun</span>
                  <span>24 Jun</span>
                  <span>26 Jun</span>
                </div>

                <div className="mt-4 flex gap-4 text-[9px] text-white/40">
                  <span>━ Actual</span>
                  <span>┄ Promedio</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA */}
          <aside className="space-y-5">
            {/* Clima */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-black">
                    Clima actual
                  </h3>

                  <p className="mt-1 text-[10px] text-white/35">
                    📍 El Rosario, Sinaloa
                  </p>
                </div>

                <span className="text-4xl">🌤️</span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-4xl font-black">
                  22°
                </span>

                <span className="pb-1 text-xs text-white/50">
                  Parcialmente nublado
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/[0.07] py-4">
                <div>
                  <p className="text-[9px] text-white/30">
                    Humedad
                  </p>
                  <p className="mt-1 text-sm font-black">
                    48%
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-white/30">
                    Viento
                  </p>
                  <p className="mt-1 text-sm font-black">
                    9 km/h
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-white/30">
                    Lluvia
                  </p>
                  <p className="mt-1 text-sm font-black">
                    10%
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-1 text-center">
                {[
                  ["Vie", "28°", "☀️"],
                  ["Sáb", "29°", "🌤️"],
                  ["Dom", "31°", "☀️"],
                  ["Lun", "30°", "🌤️"],
                  ["Mar", "28°", "🌥️"],
                ].map(([dia, temp, icono]) => (
                  <div key={dia}>
                    <p className="text-[8px] text-white/30">
                      {dia}
                    </p>

                    <p className="my-2 text-lg">
                      {icono}
                    </p>

                    <p className="text-[9px] font-bold">
                      {temp}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Actividades */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-black">
                  Actividades de hoy
                </h3>

                <button className="text-[10px] font-bold text-emerald-300">
                  Ver todas
                </button>
              </div>

              <div className="mt-4 space-y-1">
                {[
                  ["08:00", "Visita de campo", "El Rosario · Maíz", "🌿"],
                  ["10:30", "Muestreo de suelo", "San Miguel · Chile", "🧪"],
                  ["13:00", "Aplicación foliar", "Los Pinos · Frijol", "🍃"],
                  ["16:00", "Revisión de riego", "Santa Elena · Maíz", "💧"],
                ].map(([hora, titulo, detalle, icono]) => (
                  <div
                    key={hora}
                    className="flex items-center gap-3 rounded-2xl px-2 py-3 transition hover:bg-white/[0.04]"
                  >
                    <span className="w-10 text-[10px] font-bold text-white/35">
                      {hora}
                    </span>

                    <MiniIcon className="bg-emerald-500/10 text-emerald-300">
                      {icono}
                    </MiniIcon>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-black">
                        {titulo}
                      </p>

                      <p className="truncate text-[9px] text-white/35">
                        {detalle}
                      </p>
                    </div>

                    <span className="text-white/20">
                      ›
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alertas */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-black">
                  Alertas recientes
                </h3>

                <button className="text-[10px] font-bold text-emerald-300">
                  Ver todas
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex gap-3 rounded-2xl border border-red-400/10 bg-red-500/[0.04] p-3">
                  <MiniIcon className="bg-red-500/10 text-red-300">
                    ⚠
                  </MiniIcon>

                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-[11px] font-black">
                        San Miguel
                      </p>

                      <span className="text-[8px] text-white/25">
                        Hace 2 horas
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/40">
                      Estrés hídrico detectado
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.04] p-3">
                  <MiniIcon className="bg-yellow-500/10 text-yellow-300">
                    !
                  </MiniIcon>

                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-[11px] font-black">
                        El Rosario
                      </p>

                      <span className="text-[8px] text-white/25">
                        Hace 5 horas
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/40">
                      NDVI en descenso
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.04] p-3">
                  <MiniIcon className="bg-yellow-500/10 text-yellow-300">
                    !
                  </MiniIcon>

                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-[11px] font-black">
                        Los Pinos
                      </p>

                      <span className="text-[8px] text-white/25">
                        Hace 1 día
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/40">
                      Revisar presión de riego
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}