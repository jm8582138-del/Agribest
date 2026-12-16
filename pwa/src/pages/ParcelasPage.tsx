import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

type Riesgo = "Bajo" | "Medio" | "Alto";

type Parcela = {
  id: string;
  nombre: string;
  productor: string;
  cultivo: string;
  etapa: string;
  superficie: number;
  riesgo: Riesgo;
  salud: number;
  humedad: number;
  ndvi: number;
  ndre: number;
  ndmi: number;
  latitud: number;
  longitud: number;
};

const parcelas: Parcela[] = [
  {
    id: "1",
    nombre: "El Rosario",
    productor: "Carlos Mendoza",
    cultivo: "Maíz",
    etapa: "V6",
    superficie: 12.5,
    riesgo: "Bajo",
    salud: 82,
    humedad: 61,
    ndvi: 0.78,
    ndre: 0.41,
    ndmi: 0.57,
    latitud: 19.5104,
    longitud: -98.8826,
  },
  {
    id: "2",
    nombre: "San Miguel",
    productor: "María González",
    cultivo: "Jitomate",
    etapa: "Floración",
    superficie: 8.2,
    riesgo: "Medio",
    salud: 69,
    humedad: 54,
    ndvi: 0.64,
    ndre: 0.32,
    ndmi: 0.49,
    latitud: 19.5068,
    longitud: -98.8905,
  },
  {
    id: "3",
    nombre: "Los Pinos",
    productor: "Roberto Sánchez",
    cultivo: "Trigo",
    etapa: "Macollamiento",
    superficie: 15.8,
    riesgo: "Bajo",
    salud: 85,
    humedad: 68,
    ndvi: 0.81,
    ndre: 0.45,
    ndmi: 0.63,
    latitud: 19.5152,
    longitud: -98.8758,
  },
  {
    id: "4",
    nombre: "La Esperanza",
    productor: "Ana Martínez",
    cultivo: "Aguacate",
    etapa: "Fructificación",
    superficie: 8.1,
    riesgo: "Bajo",
    salud: 88,
    humedad: 72,
    ndvi: 0.84,
    ndre: 0.48,
    ndmi: 0.69,
    latitud: 19.5018,
    longitud: -98.8795,
  },
  {
    id: "5",
    nombre: "Tres Cruces",
    productor: "Jorge Ramírez",
    cultivo: "Chile",
    etapa: "Desarrollo",
    superficie: 6.4,
    riesgo: "Alto",
    salud: 57,
    humedad: 43,
    ndvi: 0.51,
    ndre: 0.24,
    ndmi: 0.38,
    latitud: 19.5182,
    longitud: -98.8892,
  },
];

/* ========================================================= */
/* ICONOS */
/* ========================================================= */

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <circle
        cx="11"
        cy="11"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m16 16 5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 4C11 4 5 8 5 14c0 3.3 2.4 5 5 5 6 0 10-6 10-15Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4 21c2-4 6-7 11-9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6.5 12 3l8 3.5v11L12 21l-8-3.5v-11Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m4 6.5 8 3.5 8-3.5M12 10v11"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 4 21 19H3L12 4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

function SatelliteIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="m14.5 9.5 4-4M9.5 14.5l-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="m13 5 6 6M5 13l6 6"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8 8a4 4 0 0 0 8 8"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3s6 6.2 6 11a6 6 0 1 1-12 0c0-4.8 6-11 6-11Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 17 10 11l4 4 6-8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 7h4v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path
        d="m12 3 1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-2.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ========================================================= */
/* MAPA */
/* ========================================================= */

function CenterMap({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([latitude, longitude], 14, {
      duration: 0.8,
    });
  }, [latitude, longitude, map]);

  return null;
}

/* ========================================================= */
/* HELPERS */
/* ========================================================= */

function riesgoColor(riesgo: Riesgo) {
  if (riesgo === "Alto") return "#D75A47";
  if (riesgo === "Medio") return "#D39B35";
  return "#3C9755";
}

function riesgoBg(riesgo: Riesgo) {
  if (riesgo === "Alto") return "#FFF0EC";
  if (riesgo === "Medio") return "#FFF5DF";
  return "#EAF5E9";
}

function cultivoBg(cultivo: string) {
  if (cultivo === "Maíz") return "#F0F6DF";
  if (cultivo === "Jitomate") return "#FFF0EC";
  if (cultivo === "Trigo") return "#F7F0DD";
  if (cultivo === "Aguacate") return "#E8F4E9";
  return "#EEF2EA";
}

function cultivoColor(cultivo: string) {
  if (cultivo === "Maíz") return "#6C8C32";
  if (cultivo === "Jitomate") return "#C45C48";
  if (cultivo === "Trigo") return "#A88436";
  if (cultivo === "Aguacate") return "#438154";
  return "#637164";
}

function saludColor(salud: number) {
  if (salud >= 80) return "#438153";
  if (salud >= 65) return "#B08431";
  return "#D05A47";
}

function getSaludTexto(salud: number) {
  if (salud >= 80) return "Saludable";
  if (salud >= 65) return "Vigilar";
  return "Atención";
}

/* ========================================================= */
/* MINI GRÁFICA */
/* ========================================================= */

function MiniTrend({ salud }: { salud: number }) {
  const offset = Math.max(0, 88 - salud);

  return (
    <svg
      viewBox="0 0 120 38"
      className="h-8 w-[105px] overflow-visible"
      fill="none"
    >
      <path
        d={`M2 ${28 + offset * 0.05}
        C18 ${20 + offset * 0.04},
        25 ${27 + offset * 0.06},
        38 ${20 + offset * 0.04}
        S60 ${10 + offset * 0.05},
        72 ${17 + offset * 0.04}
        S92 ${7 + offset * 0.08},
        118 ${4 + offset * 0.06}`}
        stroke="#5B9A63"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <path
        d={`M2 34
        C18 ${26 + offset * 0.05},
        25 ${33 + offset * 0.06},
        38 ${27 + offset * 0.04}
        S60 ${17 + offset * 0.05},
        72 ${24 + offset * 0.04}
        S92 ${14 + offset * 0.08},
        118 ${11 + offset * 0.06}`}
        stroke="#DDE9D8"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

/* ========================================================= */
/* COMPONENTE PRINCIPAL */
/* ========================================================= */

export default function ParcelasPage() {
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState("1");
  const [search, setSearch] = useState("");
  const [cultivoFilter, setCultivoFilter] = useState("Todos");
  const [riesgoFilter, setRiesgoFilter] = useState("Todos");
  const [showModal, setShowModal] = useState(false);

  const selectedParcela =
    parcelas.find((p) => p.id === selectedId) || parcelas[0];

  const cultivos = [
    "Todos",
    ...Array.from(new Set(parcelas.map((p) => p.cultivo))),
  ];

  const parcelasFiltradas = useMemo(() => {
    return parcelas.filter((p) => {
      const texto = search.toLowerCase().trim();

      const busqueda =
        !texto ||
        p.nombre.toLowerCase().includes(texto) ||
        p.productor.toLowerCase().includes(texto) ||
        p.cultivo.toLowerCase().includes(texto);

      const cultivo =
        cultivoFilter === "Todos" || p.cultivo === cultivoFilter;

      const riesgo =
        riesgoFilter === "Todos" || p.riesgo === riesgoFilter;

      return busqueda && cultivo && riesgo;
    });
  }, [search, cultivoFilter, riesgoFilter]);

  const superficieTotal = parcelas.reduce(
    (total, p) => total + p.superficie,
    0
  );

  const saludPromedio = Math.round(
    parcelas.reduce((total, p) => total + p.salud, 0) /
      parcelas.length
  );

  const humedadPromedio = Math.round(
    parcelas.reduce((total, p) => total + p.humedad, 0) /
      parcelas.length
  );

  const alertas = parcelas.filter((p) => p.riesgo === "Alto").length;

  const riesgoMedio = parcelas.filter(
    (p) => p.riesgo === "Medio"
  ).length;

  return (
    <div className="space-y-5 pb-8">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <section className="relative overflow-hidden rounded-[22px] border border-[#DDE7DA] bg-gradient-to-br from-[#F9FCF7] via-white to-[#EEF6E9] px-6 py-6 shadow-[0_8px_35px_rgba(30,65,38,0.045)]">

        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#B9D77A]/15 blur-3xl" />

        <div className="absolute -bottom-28 left-[45%] h-56 w-56 rounded-full bg-[#75A96A]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 xl:flex-row xl:items-end">

          <div>

            <div className="flex items-center gap-2">

              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#E3F0DD] text-[#4C8B58]">
                <LeafIcon />
              </span>

              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#718773]">
                Gestión agrícola
              </p>

              <span className="rounded-full border border-[#CFE0C9] bg-white/80 px-2 py-1 text-[7px] font-semibold text-[#628267]">
                OPERACIÓN ACTIVA
              </span>

            </div>

            <h1 className="mt-3 text-[30px] font-semibold tracking-[-0.05em] text-[#15231A]">
              Parcelas
            </h1>

            <p className="mt-1 max-w-[560px] text-[11px] leading-5 text-[#7B887E]">
              Consulta, monitorea y administra tus unidades productivas
              desde un solo centro de operación.
            </p>

          </div>

          <div className="flex items-center gap-2">

            <div className="hidden rounded-xl border border-[#DCE7D9] bg-white/75 px-3 py-2.5 backdrop-blur md:block">

              <div className="flex items-center gap-2">

                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF5EA] text-[#4B8756]">
                  <SatelliteIcon />
                </div>

                <div>
                  <p className="text-[7px] uppercase tracking-[0.12em] text-[#A0AAA1]">
                    Monitoreo
                  </p>

                  <p className="text-[9px] font-semibold text-[#405043]">
                    Datos actualizados
                  </p>
                </div>

              </div>

            </div>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#173D2A] to-[#286040] px-4 py-3 text-[10px] font-semibold text-white shadow-[0_7px_20px_rgba(23,61,42,0.15)] transition duration-200 hover:-translate-y-0.5 hover:from-[#225238] hover:to-[#34744C]"
            >
              <PlusIcon />
              Nueva parcela
            </button>

          </div>

        </div>

      </section>


      {/* ================================================= */}
      {/* KPIs */}
      {/* ================================================= */}

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        {/* PARCELAS */}

        <div className="group rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-[0_4px_22px_rgba(25,55,35,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(25,55,35,0.065)]">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF5EA] text-[#438153]">
              <MapPinIcon />
            </div>

            <span className="rounded-full bg-[#EAF5E9] px-2 py-1 text-[7px] font-bold text-[#4D8956]">
              ACTIVAS
            </span>

          </div>

          <div className="mt-4 flex items-end justify-between">

            <div>

              <p className="text-[8px] font-medium uppercase tracking-[0.08em] text-[#9AA49A]">
                Unidades productivas
              </p>

              <p className="mt-1 text-[28px] font-semibold tracking-[-0.055em] text-[#17251D]">
                {String(parcelas.length).padStart(2, "0")}
              </p>

            </div>

            <MiniTrend salud={saludPromedio} />

          </div>

        </div>


        {/* SUPERFICIE */}

        <div className="group rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-[0_4px_22px_rgba(25,55,35,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(25,55,35,0.065)]">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0F5EA] text-[#607F4E]">
              <AreaIcon />
            </div>

            <span className="text-[7px] font-bold uppercase tracking-[0.1em] text-[#929D94]">
              SUPERFICIE
            </span>

          </div>

          <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.08em] text-[#9AA49A]">
            Área monitoreada
          </p>

          <p className="mt-1 text-[28px] font-semibold tracking-[-0.055em] text-[#17251D]">
            {superficieTotal.toFixed(1)}
            <span className="ml-1 text-[12px] font-medium text-[#8D998F]">
              ha
            </span>
          </p>

          <p className="mt-1 text-[8px] text-[#A0AAA1]">
            En seguimiento agronómico
          </p>

        </div>


        {/* SALUD */}

        <div className="group rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-[0_4px_22px_rgba(25,55,35,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(25,55,35,0.065)]">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5E9] text-[#438153]">
              <LeafIcon />
            </div>

            <span className="rounded-full bg-[#E8F4E8] px-2 py-1 text-[7px] font-bold text-[#4D8956]">
              {getSaludTexto(saludPromedio).toUpperCase()}
            </span>

          </div>

          <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.08em] text-[#9AA49A]">
            Salud vegetal promedio
          </p>

          <div className="mt-1 flex items-center gap-2">

            <p
              className="text-[28px] font-semibold tracking-[-0.055em]"
              style={{ color: saludColor(saludPromedio) }}
            >
              {saludPromedio}%
            </p>

            <span className="text-[9px] font-medium text-[#5B9963]">
              ↑ 4.8%
            </span>

          </div>

          <p className="mt-1 text-[8px] text-[#A0AAA1]">
            Indicador general de vigor
          </p>

        </div>


        {/* ALERTAS */}

        <div className="group rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-[0_4px_22px_rgba(25,55,35,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(25,55,35,0.065)]">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0EC] text-[#D75A47]">
              <AlertIcon />
            </div>

            <span className="text-[7px] font-bold uppercase tracking-[0.1em] text-[#D75A47]">
              ATENCIÓN
            </span>

          </div>

          <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.08em] text-[#9AA49A]">
            Alertas activas
          </p>

          <div className="mt-1 flex items-end gap-2">

            <p className="text-[28px] font-semibold tracking-[-0.055em] text-[#17251D]">
              {String(alertas).padStart(2, "0")}
            </p>

            {riesgoMedio > 0 && (
              <span className="mb-1 rounded-full bg-[#FFF5DF] px-2 py-1 text-[7px] font-bold text-[#A2762F]">
                +{riesgoMedio} por vigilar
              </span>
            )}

          </div>

          <p className="mt-1 text-[8px] text-[#A0AAA1]">
            Requieren revisión
          </p>

        </div>

      </section>


      {/* ================================================= */}
      {/* BUSCADOR */}
      {/* ================================================= */}

      <section className="rounded-2xl border border-[#DFE7DD] bg-white p-3 shadow-[0_4px_20px_rgba(25,55,35,0.035)]">

        <div className="flex flex-col gap-2 xl:flex-row">

          <div className="flex h-11 flex-1 items-center gap-3 rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-3.5 transition focus-within:border-[#AFC99C] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#B9D77A]/10">

            <span className="text-[#8D9A8E]">
              <SearchIcon />
            </span>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar parcela, productor o cultivo..."
              className="w-full bg-transparent text-[10px] text-[#39463B] outline-none placeholder:text-[#A0AAA1]"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="rounded-lg px-2 py-1 text-[9px] text-[#8A958B] hover:bg-[#F0F4EE]"
              >
                Limpiar
              </button>
            )}

          </div>


          <div className="flex gap-2">

            <select
              value={cultivoFilter}
              onChange={(e) => setCultivoFilter(e.target.value)}
              className="h-11 min-w-[130px] rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 text-[10px] font-medium text-[#536156] outline-none transition hover:border-[#C8D6C4] focus:border-[#AFC99C]"
            >
              {cultivos.map((cultivo) => (
                <option key={cultivo}>{cultivo}</option>
              ))}
            </select>


            <select
              value={riesgoFilter}
              onChange={(e) => setRiesgoFilter(e.target.value)}
              className="h-11 min-w-[120px] rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 text-[10px] font-medium text-[#536156] outline-none transition hover:border-[#C8D6C4] focus:border-[#AFC99C]"
            >
              <option>Todos</option>
              <option>Bajo</option>
              <option>Medio</option>
              <option>Alto</option>
            </select>

          </div>

        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">

          <span className="text-[8px] font-medium text-[#9AA49A]">
            Estado:
          </span>

          {["Todos", "Bajo", "Medio", "Alto"].map((riesgo) => (

            <button
              key={riesgo}
              onClick={() => setRiesgoFilter(riesgo)}
              className={`rounded-full px-3 py-1.5 text-[7px] font-semibold transition ${
                riesgoFilter === riesgo
                  ? "bg-[#173D2A] text-white shadow-sm"
                  : "bg-[#F2F5F0] text-[#718071] hover:bg-[#E8EFE5]"
              }`}
            >
              {riesgo}
            </button>

          ))}

          <span className="ml-auto hidden text-[8px] text-[#9AA49A] md:block">
            {parcelasFiltradas.length} de {parcelas.length} unidades visibles
          </span>

        </div>

      </section>


      {/* ================================================= */}
      {/* CONTENIDO */}
      {/* ================================================= */}

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.03fr_0.97fr]">

        {/* ================================================= */}
        {/* LISTA */}
        {/* ================================================= */}

        <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-[0_4px_22px_rgba(25,55,35,0.035)]">

          <div className="border-b border-[#E8EEE6] px-5 py-4">

            <div className="flex items-start justify-between gap-3">

              <div>

                <div className="flex items-center gap-2">

                  <h2 className="text-[14px] font-semibold text-[#1C291F]">
                    Unidades productivas
                  </h2>

                  <span className="rounded-full bg-[#F0F5EC] px-2 py-1 text-[7px] font-bold text-[#5B8061]">
                    {parcelasFiltradas.length}
                  </span>

                </div>

                <p className="mt-1 text-[8px] text-[#99A49A]">
                  Estado agronómico y variables principales
                </p>

              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-[#DCE7D9] bg-[#F7FAF6] px-2.5 py-1.5">

                <span className="h-1.5 w-1.5 rounded-full bg-[#69A56A] shadow-[0_0_7px_rgba(105,165,106,0.55)]" />

                <span className="text-[7px] font-bold text-[#5C8163]">
                  MONITOREO ACTIVO
                </span>

              </div>

            </div>

          </div>


          <div className="max-h-[650px] overflow-y-auto">

            {parcelasFiltradas.map((parcela) => {

              const selected = parcela.id === selectedId;

              return (

                <button
                  key={parcela.id}
                  onClick={() => setSelectedId(parcela.id)}
                  className={`group relative w-full border-b border-[#EEF2EC] px-5 py-4 text-left transition-all duration-200 ${
                    selected
                      ? "bg-gradient-to-r from-[#F1F8EF] to-white"
                      : "bg-white hover:bg-[#FAFCF9]"
                  }`}
                >

                  {selected && (
                    <span className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#6FA85E] to-[#2E7849]" />
                  )}

                  <div className="flex items-start gap-3">

                    <div
                      className={`relative mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                        selected
                          ? "bg-gradient-to-br from-[#DCECCF] to-[#BBD99C] text-[#3F7650]"
                          : "bg-[#F2F5F1] text-[#809080] group-hover:bg-[#EAF2E6] group-hover:text-[#52785A]"
                      }`}
                    >
                      <LeafIcon />

                      <span
                        className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white"
                        style={{
                          backgroundColor: riesgoColor(parcela.riesgo),
                        }}
                      />

                    </div>


                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-3">

                        <div className="min-w-0">

                          <div className="flex flex-wrap items-center gap-2">

                            <h3 className="truncate text-[12px] font-semibold text-[#263329]">
                              {parcela.nombre}
                            </h3>

                            <span
                              className="rounded-full px-2 py-1 text-[7px] font-bold"
                              style={{
                                background: riesgoBg(parcela.riesgo),
                                color: riesgoColor(parcela.riesgo),
                              }}
                            >
                              {parcela.riesgo}
                            </span>

                          </div>

                          <p className="mt-1 text-[9px] text-[#8A958B]">
                            {parcela.productor}
                          </p>

                        </div>


                        <div className="text-right">

                          <p
                            className="text-[16px] font-semibold"
                            style={{
                              color: saludColor(parcela.salud),
                            }}
                          >
                            {parcela.salud}%
                          </p>

                          <p className="text-[7px] text-[#9CA69D]">
                            salud vegetal
                          </p>

                        </div>

                      </div>


                      {/* TAGS */}

                      <div className="mt-3 flex flex-wrap items-center gap-1.5">

                        <span
                          className="rounded-lg px-2.5 py-1.5 text-[8px] font-semibold"
                          style={{
                            background: cultivoBg(parcela.cultivo),
                            color: cultivoColor(parcela.cultivo),
                          }}
                        >
                          {parcela.cultivo}
                        </span>

                        <span className="flex items-center gap-1 rounded-lg bg-[#F5F7F4] px-2.5 py-1.5 text-[8px] text-[#718071]">
                          {parcela.superficie} ha
                        </span>

                        <span className="rounded-lg bg-[#F5F7F4] px-2.5 py-1.5 text-[8px] text-[#718071]">
                          Etapa {parcela.etapa}
                        </span>

                        <span className="flex items-center gap-1 rounded-lg bg-[#F5F7F4] px-2.5 py-1.5 text-[8px] text-[#718071]">
                          <span className="text-[#639B6B]">
                            <DropletIcon />
                          </span>
                          {parcela.humedad}%
                        </span>

                      </div>


                      {/* ÍNDICES */}

                      <div className="mt-3 grid grid-cols-3 gap-1.5">

                        <div className="rounded-lg border border-[#EEF2EB] bg-[#FAFCF9] px-2 py-2">

                          <div className="flex items-center justify-between">

                            <span className="text-[7px] text-[#9AA49A]">
                              NDVI
                            </span>

                            <span className="h-1.5 w-1.5 rounded-full bg-[#68A866]" />

                          </div>

                          <p className="mt-1 text-[10px] font-semibold text-[#3C513F]">
                            {parcela.ndvi}
                          </p>

                        </div>


                        <div className="rounded-lg border border-[#EEF2EB] bg-[#FAFCF9] px-2 py-2">

                          <div className="flex items-center justify-between">

                            <span className="text-[7px] text-[#9AA49A]">
                              NDRE
                            </span>

                            <span className="h-1.5 w-1.5 rounded-full bg-[#7A9D55]" />

                          </div>

                          <p className="mt-1 text-[10px] font-semibold text-[#3C513F]">
                            {parcela.ndre}
                          </p>

                        </div>


                        <div className="rounded-lg border border-[#EEF2EB] bg-[#FAFCF9] px-2 py-2">

                          <div className="flex items-center justify-between">

                            <span className="text-[7px] text-[#9AA49A]">
                              NDMI
                            </span>

                            <span className="h-1.5 w-1.5 rounded-full bg-[#5890A0]" />

                          </div>

                          <p className="mt-1 text-[10px] font-semibold text-[#3C513F]">
                            {parcela.ndmi}
                          </p>

                        </div>

                      </div>


                      {/* BARRA */}

                      <div className="mt-3 flex items-center gap-2">

                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EDF1EC]">

                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${parcela.salud}%`,
                              background:
                                parcela.salud >= 80
                                  ? "linear-gradient(90deg,#79B36B,#2D8950)"
                                  : parcela.salud >= 65
                                  ? "linear-gradient(90deg,#D5B45A,#B08431)"
                                  : "linear-gradient(90deg,#E08069,#D05A47)",
                            }}
                          />

                        </div>

                        <span className="text-[7px] font-medium text-[#9AA49A]">
                          {getSaludTexto(parcela.salud)}
                        </span>

                      </div>

                    </div>

                  </div>

                </button>

              );

            })}


            {parcelasFiltradas.length === 0 && (

              <div className="px-5 py-16 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F4EE] text-[#7B8B7C]">
                  <SearchIcon />
                </div>

                <p className="mt-4 text-[13px] font-semibold text-[#344036]">
                  No encontramos parcelas
                </p>

                <p className="mt-1 text-[9px] text-[#9AA49A]">
                  Intenta cambiar los filtros de búsqueda.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCultivoFilter("Todos");
                    setRiesgoFilter("Todos");
                  }}
                  className="mt-4 rounded-xl bg-[#173D2A] px-4 py-2 text-[8px] font-semibold text-white"
                >
                  Restablecer filtros
                </button>

              </div>

            )}

          </div>

        </div>


        {/* ================================================= */}
        {/* PANEL DERECHO */}
        {/* ================================================= */}

        <div className="space-y-4">

          {/* MAPA */}

          <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-[0_4px_22px_rgba(25,55,35,0.035)]">

            <div className="flex items-center justify-between border-b border-[#E8EEE6] px-5 py-4">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF5EA] text-[#438153]">
                  <MapPinIcon />
                </div>

                <div>

                  <div className="flex items-center gap-2">

                    <h2 className="text-[13px] font-semibold text-[#1C291F]">
                      Mapa operativo
                    </h2>

                    <span className="rounded-full bg-[#EAF5E9] px-2 py-1 text-[7px] font-bold text-[#4D8956]">
                      EN VIVO
                    </span>

                  </div>

                  <p className="mt-0.5 text-[8px] text-[#99A49A]">
                    Ubicación y nivel de riesgo
                  </p>

                </div>

              </div>


              <div className="hidden items-center gap-2 rounded-xl bg-[#F7F9F5] px-3 py-2 sm:flex">

                <SatelliteIcon />

                <div>

                  <p className="text-[7px] uppercase tracking-[0.1em] text-[#A0AAA1]">
                    Fuente
                  </p>

                  <p className="text-[8px] font-semibold text-[#536156]">
                    Satélite
                  </p>

                </div>

              </div>

            </div>


            <div className="relative h-[350px]">

              <MapContainer
                center={[
                  selectedParcela.latitud,
                  selectedParcela.longitud,
                ]}
                zoom={14}
                scrollWheelZoom={false}
                className="h-full w-full"
              >

                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <CenterMap
                  latitude={selectedParcela.latitud}
                  longitude={selectedParcela.longitud}
                />


                {parcelas.map((parcela) => {

                  const selected =
                    parcela.id === selectedParcela.id;

                  return (

                    <CircleMarker
                      key={parcela.id}
                      center={[
                        parcela.latitud,
                        parcela.longitud,
                      ]}
                      radius={selected ? 12 : 8}
                      pathOptions={{
                        color: "#FFFFFF",
                        weight: selected ? 3 : 2,
                        fillColor: riesgoColor(parcela.riesgo),
                        fillOpacity: selected ? 1 : 0.88,
                      }}
                      eventHandlers={{
                        click: () => setSelectedId(parcela.id),
                      }}
                    >

                      <Popup>

                        <div className="min-w-[170px]">

                          <div className="flex items-center justify-between gap-3">

                            <p className="font-semibold text-[#263329]">
                              {parcela.nombre}
                            </p>

                            <span
                              className="rounded-full px-2 py-1 text-[9px] font-semibold"
                              style={{
                                background:
                                  riesgoBg(parcela.riesgo),
                                color:
                                  riesgoColor(parcela.riesgo),
                              }}
                            >
                              {parcela.riesgo}
                            </span>

                          </div>

                          <p className="mt-2 text-xs text-[#68736A]">
                            {parcela.productor}
                          </p>

                          <div className="mt-2 grid grid-cols-2 gap-2">

                            <div>
                              <p className="text-[9px] text-gray-400">
                                Cultivo
                              </p>
                              <p className="text-xs font-semibold">
                                {parcela.cultivo}
                              </p>
                            </div>

                            <div>
                              <p className="text-[9px] text-gray-400">
                                Salud
                              </p>
                              <p className="text-xs font-semibold">
                                {parcela.salud}%
                              </p>
                            </div>

                          </div>

                        </div>

                      </Popup>

                    </CircleMarker>

                  );
                })}

              </MapContainer>


              {/* MAPA OVERLAY SUPERIOR */}

              <div className="pointer-events-none absolute left-3 top-3 z-[500]">

                <div className="rounded-xl border border-white/60 bg-white/90 px-3 py-2 shadow-lg backdrop-blur">

                  <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-[#738074]">
                    Parcela seleccionada
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-[#344036]">
                    {selectedParcela.nombre}
                  </p>

                </div>

              </div>


              {/* LEYENDA */}

              <div className="absolute bottom-3 left-3 z-[500] rounded-xl border border-white/60 bg-white/92 px-3 py-2.5 shadow-lg backdrop-blur">

                <p className="mb-2 text-[7px] font-bold uppercase tracking-[0.12em] text-[#738074]">
                  Nivel de riesgo
                </p>

                <div className="flex items-center gap-3">

                  <span className="flex items-center gap-1 text-[7px] text-[#7E897F]">
                    <span className="h-2 w-2 rounded-full bg-[#3C9755]" />
                    Bajo
                  </span>

                  <span className="flex items-center gap-1 text-[7px] text-[#7E897F]">
                    <span className="h-2 w-2 rounded-full bg-[#D39B35]" />
                    Medio
                  </span>

                  <span className="flex items-center gap-1 text-[7px] text-[#7E897F]">
                    <span className="h-2 w-2 rounded-full bg-[#D75A47]" />
                    Alto
                  </span>

                </div>

              </div>

            </div>

          </div>


          {/* ================================================= */}
          {/* DETALLE SELECCIONADO */}
          {/* ================================================= */}

          <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-[0_4px_22px_rgba(25,55,35,0.035)]">

            <div className="relative overflow-hidden bg-gradient-to-br from-[#173D2A] via-[#214F36] to-[#2B6443] px-5 py-5 text-white">

              <div className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-[#B9D77A]/10 blur-3xl" />

              <div className="relative flex items-start justify-between gap-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#DCECCF] to-[#BBD99C] text-[#3B714D] shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
                    <LeafIcon />
                  </div>

                  <div>

                    <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-[#B9D77A]">
                      Unidad productiva
                    </p>

                    <h2 className="mt-1 text-[17px] font-semibold tracking-[-0.025em]">
                      {selectedParcela.nombre}
                    </h2>

                    <p className="mt-0.5 text-[8px] text-white/45">
                      {selectedParcela.productor}
                    </p>

                  </div>

                </div>


                <span
                  className="rounded-full px-2.5 py-1.5 text-[7px] font-bold"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    color:
                      selectedParcela.riesgo === "Alto"
                        ? "#FFB1A4"
                        : selectedParcela.riesgo === "Medio"
                        ? "#F2D38C"
                        : "#BDE0AE",
                  }}
                >
                  RIESGO {selectedParcela.riesgo.toUpperCase()}
                </span>

              </div>

            </div>


            <div className="p-5">

              {/* MÉTRICAS AGRONÓMICAS */}

              <div className="grid grid-cols-3 gap-2">

                <div className="rounded-xl border border-[#E8EEE5] bg-[#F8FAF7] p-3">

                  <div className="flex items-center gap-1.5 text-[#739176]">
                    <LeafIcon />
                    <span className="text-[7px] font-bold uppercase tracking-[0.08em]">
                      Cultivo
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] font-semibold text-[#354336]">
                    {selectedParcela.cultivo}
                  </p>

                </div>


                <div className="rounded-xl border border-[#E8EEE5] bg-[#F8FAF7] p-3">

                  <div className="flex items-center gap-1.5 text-[#739176]">
                    <AreaIcon />
                    <span className="text-[7px] font-bold uppercase tracking-[0.08em]">
                      Área
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] font-semibold text-[#354336]">
                    {selectedParcela.superficie} ha
                  </p>

                </div>


                <div className="rounded-xl border border-[#E8EEE5] bg-[#F8FAF7] p-3">

                  <div className="flex items-center gap-1.5 text-[#739176]">
                    <DropletIcon />
                    <span className="text-[7px] font-bold uppercase tracking-[0.08em]">
                      Humedad
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] font-semibold text-[#354336]">
                    {selectedParcela.humedad}%
                  </p>

                </div>

              </div>


              {/* ÍNDICES */}

              <div className="mt-4">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-[9px] font-semibold text-[#536156]">
                      Indicadores satelitales
                    </p>

                    <p className="mt-0.5 text-[7px] text-[#A0AAA1]">
                      Última lectura disponible
                    </p>

                  </div>

                  <span className="flex items-center gap-1 text-[7px] font-semibold text-[#5E8B63]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#65A266]" />
                    DATOS DISPONIBLES
                  </span>

                </div>


                <div className="mt-2 grid grid-cols-3 gap-2">

                  <div className="rounded-xl bg-[#F1F7ED] p-3">

                    <p className="text-[7px] font-bold text-[#7B9279]">
                      NDVI
                    </p>

                    <p className="mt-1 text-[16px] font-semibold text-[#3D7447]">
                      {selectedParcela.ndvi}
                    </p>

                    <p className="mt-0.5 text-[7px] text-[#709071]">
                      Vigor
                    </p>

                  </div>


                  <div className="rounded-xl bg-[#F5F5EA] p-3">

                    <p className="text-[7px] font-bold text-[#8D8C68]">
                      NDRE
                    </p>

                    <p className="mt-1 text-[16px] font-semibold text-[#66703E]">
                      {selectedParcela.ndre}
                    </p>

                    <p className="mt-0.5 text-[7px] text-[#888C6B]">
                      Clorofila
                    </p>

                  </div>


                  <div className="rounded-xl bg-[#EDF5F6] p-3">

                    <p className="text-[7px] font-bold text-[#708C91]">
                      NDMI
                    </p>

                    <p className="mt-1 text-[16px] font-semibold text-[#477B88]">
                      {selectedParcela.ndmi}
                    </p>

                    <p className="mt-0.5 text-[7px] text-[#719198]">
                      Humedad
                    </p>

                  </div>

                </div>

              </div>


              {/* SALUD */}

              <div className="mt-5 rounded-xl border border-[#E4EBE1] bg-[#FAFCF9] p-3.5">

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-2">

                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5E9] text-[#4C8956]">
                      <TrendIcon />
                    </div>

                    <div>

                      <p className="text-[9px] font-semibold text-[#536156]">
                        Salud vegetal
                      </p>

                      <p className="text-[7px] text-[#9AA49A]">
                        Indicador general de vigor
                      </p>

                    </div>

                  </div>

                  <span
                    className="text-[17px] font-semibold"
                    style={{
                      color: saludColor(selectedParcela.salud),
                    }}
                  >
                    {selectedParcela.salud}%
                  </span>

                </div>


                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9EEE8]">

                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${selectedParcela.salud}%`,
                      background:
                        selectedParcela.salud >= 80
                          ? "linear-gradient(90deg,#79B36B,#2D8950)"
                          : selectedParcela.salud >= 65
                          ? "linear-gradient(90deg,#D5B45A,#B08431)"
                          : "linear-gradient(90deg,#E08069,#D05A47)",
                    }}
                  />

                </div>

              </div>


              {/* INSIGHT IA */}

              <div className="mt-4 rounded-xl border border-[#DCE8D7] bg-gradient-to-br from-[#F2F8EE] to-[#F8FBF7] p-3.5">

                <div className="flex items-start gap-2.5">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DCECCF] text-[#4D8757]">
                    <SparkIcon />
                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <p className="text-[9px] font-bold text-[#3E6947]">
                        Insight AgriBest IA
                      </p>

                      <span className="rounded-full bg-[#E3F0DD] px-2 py-0.5 text-[6px] font-bold text-[#5D8762]">
                        DEMO
                      </span>

                    </div>

                    <p className="mt-1.5 text-[8px] leading-4 text-[#718071]">

                      {selectedParcela.riesgo === "Alto"
                        ? "La parcela presenta indicadores que requieren revisión prioritaria. Se recomienda realizar diagnóstico de campo y verificar humedad antes de definir una acción."
                        : selectedParcela.riesgo === "Medio"
                        ? "Se detectan condiciones que conviene vigilar. La tendencia de humedad y vigor deberá revisarse durante los próximos monitoreos."
                        : "Los indicadores actuales muestran un comportamiento favorable. Mantén el seguimiento para confirmar la estabilidad del cultivo."}

                    </p>

                  </div>

                </div>

              </div>


              {/* BOTÓN */}

              <button
                onClick={() =>
                  navigate(
                    `/ingeniero/parcelas/${selectedParcela.id}`
                  )
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#173D2A] to-[#286040] py-3.5 text-[9px] font-semibold text-white shadow-[0_7px_18px_rgba(23,61,42,0.12)] transition duration-200 hover:-translate-y-0.5 hover:from-[#235238] hover:to-[#34744C]"
              >
                Abrir expediente completo
                <span>→</span>
              </button>

            </div>

          </div>


          {/* ================================================= */}
          {/* RESUMEN OPERATIVO */}
          {/* ================================================= */}

          <div className="rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-[0_4px_22px_rgba(25,55,35,0.035)]">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[10px] font-semibold text-[#344036]">
                  Resumen de operación
                </p>

                <p className="mt-0.5 text-[7px] text-[#9AA49A]">
                  Variables generales de las unidades
                </p>

              </div>

              <span className="rounded-full bg-[#EEF5EA] px-2 py-1 text-[7px] font-bold text-[#5C8462]">
                AGRODATA
              </span>

            </div>


            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="rounded-xl bg-[#F7F9F6] p-3">

                <div className="flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5E9] text-[#4B8756]">
                    <DropletIcon />
                  </div>

                  <div>

                    <p className="text-[7px] text-[#9AA49A]">
                      Humedad promedio
                    </p>

                    <p className="text-[12px] font-semibold text-[#405043]">
                      {humedadPromedio}%
                    </p>

                  </div>

                </div>

              </div>


              <div className="rounded-xl bg-[#F7F9F6] p-3">

                <div className="flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF5EA] text-[#4B8756]">
                    <LeafIcon />
                  </div>

                  <div>

                    <p className="text-[7px] text-[#9AA49A]">
                      Cultivos
                    </p>

                    <p className="text-[12px] font-semibold text-[#405043]">
                      {new Set(parcelas.map((p) => p.cultivo)).size}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================= */}
      {/* MODAL NUEVA PARCELA */}
      {/* ================================================= */}

      {showModal && (

        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-[3000] flex items-center justify-center bg-[#102218]/50 px-4 backdrop-blur-md"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[500px] overflow-hidden rounded-[22px] border border-[#DDE7DA] bg-white shadow-[0_30px_90px_rgba(15,35,22,0.22)]"
          >

            {/* HEADER */}

            <div className="relative overflow-hidden bg-gradient-to-br from-[#123522] via-[#173D2A] to-[#2B6544] px-6 py-6 text-white">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#B9D77A]/10 blur-3xl" />

              <div className="absolute -bottom-16 left-[40%] h-28 w-28 rounded-full bg-[#7EAE69]/10 blur-2xl" />

              <div className="relative flex items-start justify-between">

                <div>

                  <div className="flex items-center gap-2">

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B9D77A]/15 text-[#CBE58F]">
                      <MapPinIcon />
                    </div>

                    <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#B9D77A]">
                      Gestión agrícola
                    </p>

                  </div>

                  <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.03em]">
                    Nueva parcela
                  </h2>

                  <p className="mt-1 text-[9px] text-white/45">
                    Registra una nueva unidad productiva en AgriBest.
                  </p>

                </div>


                <button
                  onClick={() => setShowModal(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.07] text-white/45 transition hover:bg-white/10 hover:text-white"
                >
                  ×
                </button>

              </div>

            </div>


            {/* FORMULARIO */}

            <div className="p-6">

              <div className="mb-5 rounded-xl border border-[#E2EBDD] bg-[#F5F9F2] p-3">

                <div className="flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DDECCF] text-[#4A8053]">
                    <SparkIcon />
                  </div>

                  <p className="text-[8px] leading-4 text-[#657565]">
                    Después podrás agregar ubicación, cultivo, variedad,
                    historial, análisis y datos de monitoreo.
                  </p>

                </div>

              </div>


              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                  ["Nombre de la parcela", "Ej. El Porvenir"],
                  ["Productor", "Nombre del productor"],
                  ["Cultivo", "Ej. Maíz"],
                  ["Superficie", "Ej. 10.5 ha"],
                ].map(([label, placeholder]) => (

                  <div key={label}>

                    <label className="mb-1.5 block text-[9px] font-semibold text-[#465247]">
                      {label}
                    </label>

                    <input
                      placeholder={placeholder}
                      className="w-full rounded-xl border border-[#DEE6DC] bg-[#FBFCFA] px-3 py-3 text-[10px] text-[#39463B] outline-none transition placeholder:text-[#A5AEA5] focus:border-[#AFC99C] focus:bg-white focus:ring-2 focus:ring-[#B9D77A]/10"
                    />

                  </div>

                ))}

              </div>


              <div className="mt-4">

                <label className="mb-1.5 block text-[9px] font-semibold text-[#465247]">
                  Ubicación
                </label>

                <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#C9D7C4] bg-[#F8FAF7] px-3 py-3">

                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3E6] text-[#4D8757]">
                    <MapPinIcon />
                  </div>

                  <div>

                    <p className="text-[9px] font-semibold text-[#526153]">
                      Agregar ubicación de la parcela
                    </p>

                    <p className="mt-0.5 text-[7px] text-[#9AA49A]">
                      La ubicación permitirá habilitar el monitoreo geoespacial.
                    </p>

                  </div>

                </div>

              </div>


              <div className="mt-6 flex justify-end gap-2">

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-[#DCE4DA] bg-white px-4 py-2.5 text-[9px] font-semibold text-[#667267] transition hover:bg-[#F7F9F6]"
                >
                  Cancelar
                </button>

                <button
                  onClick={() => setShowModal(false)}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#173D2A] to-[#286040] px-4 py-2.5 text-[9px] font-semibold text-white shadow-[0_5px_14px_rgba(23,61,42,0.12)] transition hover:from-[#235238] hover:to-[#34744C]"
                >
                  <PlusIcon />
                  Guardar parcela
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}