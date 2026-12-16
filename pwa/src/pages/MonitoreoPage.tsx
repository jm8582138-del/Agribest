import { useState } from "react";

type ParcelaMonitoreo = {
  id: number;
  nombre: string;
  cultivo: string;
  productor: string;
  ndvi: number;
  ndmi: number;
  humedad: number;
  temperatura: number;
  estado: "Estable" | "Vigilar" | "Crítico";
};

const parcelas: ParcelaMonitoreo[] = [
  {
    id: 1,
    nombre: "La Palma",
    cultivo: "Maíz",
    productor: "Carlos Ramírez",
    ndvi: 0.82,
    ndmi: 0.61,
    humedad: 68,
    temperatura: 27,
    estado: "Estable",
  },
  {
    id: 2,
    nombre: "El Rosario",
    cultivo: "Maíz",
    productor: "María González",
    ndvi: 0.74,
    ndmi: 0.54,
    humedad: 61,
    temperatura: 28,
    estado: "Estable",
  },
  {
    id: 3,
    nombre: "San Miguel",
    cultivo: "Chile",
    productor: "José Hernández",
    ndvi: 0.43,
    ndmi: 0.31,
    humedad: 42,
    temperatura: 31,
    estado: "Crítico",
  },
  {
    id: 4,
    nombre: "Los Pinos",
    cultivo: "Frijol",
    productor: "Ana Martínez",
    ndvi: 0.79,
    ndmi: 0.58,
    humedad: 65,
    temperatura: 26,
    estado: "Estable",
  },
  {
    id: 5,
    nombre: "Santa Elena",
    cultivo: "Maíz",
    productor: "Roberto López",
    ndvi: 0.67,
    ndmi: 0.48,
    humedad: 55,
    temperatura: 29,
    estado: "Vigilar",
  },
];

export default function MonitoreoPage() {
  const [parcelaActiva, setParcelaActiva] =
    useState<ParcelaMonitoreo>(parcelas[0]);

  const [capa, setCapa] = useState("NDVI");

  const promedioNDVI =
    parcelas.reduce((suma, parcela) => suma + parcela.ndvi, 0) /
    parcelas.length;

  const promedioNDMI =
    parcelas.reduce((suma, parcela) => suma + parcela.ndmi, 0) /
    parcelas.length;

  const promedioHumedad =
    parcelas.reduce((suma, parcela) => suma + parcela.humedad, 0) /
    parcelas.length;

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">
      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Observación agrícola
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            🛰️ Monitoreo
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Consulta indicadores de vegetación, humedad y
            condiciones actuales de las parcelas.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />

          <span className="text-[10px] font-black text-white/50">
            Última actualización: Hoy 08:45
          </span>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            NDVI promedio
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            {promedioNDVI.toFixed(2)}
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Vegetación favorable
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            NDMI promedio
          </p>

          <p className="mt-2 text-3xl font-black">
            {promedioNDMI.toFixed(2)}
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Humedad vegetal
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Humedad de suelo
          </p>

          <p className="mt-2 text-3xl font-black">
            {Math.round(promedioHumedad)}
            <span className="text-sm text-white/30">%</span>
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Condición adecuada
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Parcelas a vigilar
          </p>

          <p className="mt-2 text-3xl font-black text-red-300">
            2
          </p>

          <p className="mt-1 text-[9px] text-red-300">
            Revisión recomendada
          </p>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">
        {/* MAPA SIMULADO */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a2b20]">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-black">
                Mapa de monitoreo
              </h2>

              <p className="mt-1 text-[10px] text-white/30">
                Visualización de indicadores por parcela
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {["NDVI", "NDMI", "Humedad", "Riesgo"].map(
                (nombreCapa) => (
                  <button
                    key={nombreCapa}
                    onClick={() => setCapa(nombreCapa)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-black ${
                      capa === nombreCapa
                        ? "bg-emerald-500 text-[#062118]"
                        : "bg-white/[0.05] text-white/35"
                    }`}
                  >
                    {nombreCapa}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="relative h-[520px] overflow-hidden bg-gradient-to-br from-[#123d2c] via-[#1b5135] to-[#0b2b20]">
            {/* PATRÓN DEL CAMPO */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute left-[5%] top-[8%] h-[120px] w-[30%] rotate-6 rounded-[40%] border-2 border-emerald-200/30" />

              <div className="absolute left-[40%] top-[18%] h-[150px] w-[38%] -rotate-12 rounded-[40%] border-2 border-emerald-200/30" />

              <div className="absolute left-[18%] top-[50%] h-[130px] w-[35%] rotate-12 rounded-[40%] border-2 border-emerald-200/30" />

              <div className="absolute right-[4%] bottom-[8%] h-[150px] w-[34%] -rotate-6 rounded-[40%] border-2 border-emerald-200/30" />
            </div>

            {/* PARCELAS */}
            {parcelas.map((parcela, index) => {
              const posiciones = [
                "left-[15%] top-[18%]",
                "left-[48%] top-[20%]",
                "left-[68%] top-[43%]",
                "left-[27%] top-[58%]",
                "left-[73%] top-[70%]",
              ];

              const intensidad =
                capa === "NDVI"
                  ? parcela.ndvi
                  : capa === "NDMI"
                    ? parcela.ndmi
                    : parcela.humedad / 100;

              return (
                <button
                  key={parcela.id}
                  onClick={() => setParcelaActiva(parcela)}
                  className={`absolute ${posiciones[index]} group`}
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-xl transition group-hover:scale-110 ${
                      parcela.estado === "Crítico"
                        ? "border-red-300 bg-red-500/30"
                        : parcela.estado === "Vigilar"
                          ? "border-yellow-300 bg-yellow-500/30"
                          : "border-emerald-200 bg-emerald-500/30"
                    }`}
                    style={{
                      opacity: 0.65 + intensidad * 0.35,
                    }}
                  >
                    <span className="text-xl">
                      🌱
                    </span>

                    <span
                      className={`absolute -right-1 -top-1 h-3 w-3 rounded-full ${
                        parcela.estado === "Crítico"
                          ? "bg-red-400"
                          : parcela.estado === "Vigilar"
                            ? "bg-yellow-400"
                            : "bg-emerald-400"
                      }`}
                    />
                  </div>

                  <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#062118]/90 px-2 py-1 opacity-0 transition group-hover:opacity-100">
                    <p className="text-[8px] font-black">
                      {parcela.nombre}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* LEYENDA */}
            <div className="absolute bottom-4 left-4 rounded-2xl border border-white/10 bg-[#062118]/90 p-4 backdrop-blur">
              <p className="text-[8px] font-black uppercase tracking-wider text-white/30">
                {capa}
              </p>

              <div className="mt-3 h-2 w-40 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400" />

              <div className="mt-1 flex justify-between text-[7px] text-white/35">
                <span>Bajo</span>
                <span>Medio</span>
                <span>Alto</span>
              </div>
            </div>

            {/* PARCELA ACTIVA */}
            <div className="absolute right-4 top-4 w-[250px] rounded-2xl border border-white/10 bg-[#062118]/95 p-4 shadow-2xl backdrop-blur">
              <p className="text-[8px] font-black uppercase tracking-wider text-emerald-300/50">
                Parcela seleccionada
              </p>

              <h3 className="mt-1 text-base font-black">
                {parcelaActiva.nombre}
              </h3>

              <p className="text-[9px] text-white/30">
                {parcelaActiva.productor}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white/[0.05] p-2">
                  <p className="text-[7px] text-white/25">
                    NDVI
                  </p>

                  <p className="mt-1 text-xs font-black text-emerald-300">
                    {parcelaActiva.ndvi}
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.05] p-2">
                  <p className="text-[7px] text-white/25">
                    NDMI
                  </p>

                  <p className="mt-1 text-xs font-black">
                    {parcelaActiva.ndmi}
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.05] p-2">
                  <p className="text-[7px] text-white/25">
                    Humedad
                  </p>

                  <p className="mt-1 text-xs font-black">
                    {parcelaActiva.humedad}%
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[8px] text-white/30">
                  Cultivo
                </span>

                <span className="text-[9px] font-black">
                  {parcelaActiva.cultivo}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between">
                <span className="text-[8px] text-white/30">
                  Temperatura
                </span>

                <span className="text-[9px] font-black">
                  {parcelaActiva.temperatura}°C
                </span>
              </div>

              <div className="mt-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-[8px] font-black ${
                    parcelaActiva.estado === "Estable"
                      ? "bg-emerald-400/10 text-emerald-300"
                      : parcelaActiva.estado === "Vigilar"
                        ? "bg-yellow-400/10 text-yellow-300"
                        : "bg-red-400/10 text-red-300"
                  }`}
                >
                  {parcelaActiva.estado}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* LISTADO */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-black">
              Estado de parcelas
            </h2>

            <p className="mt-1 text-[10px] text-white/30">
              Indicadores recientes
            </p>
          </div>

          <div className="max-h-[520px] overflow-y-auto p-3">
            {parcelas.map((parcela) => (
              <button
                key={parcela.id}
                onClick={() => setParcelaActiva(parcela)}
                className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
                  parcelaActiva.id === parcela.id
                    ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                    : "border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      parcela.estado === "Estable"
                        ? "bg-emerald-400/10"
                        : parcela.estado === "Vigilar"
                          ? "bg-yellow-400/10"
                          : "bg-red-400/10"
                    }`}
                  >
                    🌱
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-black">
                        {parcela.nombre}
                      </p>

                      <span
                        className={`h-2 w-2 rounded-full ${
                          parcela.estado === "Estable"
                            ? "bg-emerald-400"
                            : parcela.estado === "Vigilar"
                              ? "bg-yellow-400"
                              : "bg-red-400"
                        }`}
                      />
                    </div>

                    <p className="mt-1 text-[9px] text-white/30">
                      {parcela.cultivo} · {parcela.productor}
                    </p>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <div>
                        <p className="text-[7px] text-white/25">
                          NDVI
                        </p>

                        <p className="mt-1 text-[9px] font-black text-emerald-300">
                          {parcela.ndvi}
                        </p>
                      </div>

                      <div>
                        <p className="text-[7px] text-white/25">
                          NDMI
                        </p>

                        <p className="mt-1 text-[9px] font-black">
                          {parcela.ndmi}
                        </p>
                      </div>

                      <div>
                        <p className="text-[7px] text-white/25">
                          Humedad
                        </p>

                        <p className="mt-1 text-[9px] font-black">
                          {parcela.humedad}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* INDICADORES */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
            Vegetación
          </p>

          <p className="mt-2 text-xl font-black">
            NDVI favorable
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            La mayoría de las parcelas presentan una condición
            vegetativa estable.
          </p>
        </div>

        <div className="rounded-3xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-blue-300/50">
            Humedad
          </p>

          <p className="mt-2 text-xl font-black">
            {Math.round(promedioHumedad)}%
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            Promedio estimado de humedad en las unidades
            monitoreadas.
          </p>
        </div>

        <div className="rounded-3xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-red-300/50">
            Atención
          </p>

          <p className="mt-2 text-xl font-black">
            San Miguel
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            Presenta indicadores inferiores al resto de las
            unidades monitoreadas.
          </p>
        </div>
      </div>
    </div>
  );
}