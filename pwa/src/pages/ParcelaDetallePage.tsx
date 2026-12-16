import { useState } from "react";
import { Link, useParams } from "react-router-dom";

const parcela = {
  nombre: "La Palma",
  productor: "Carlos Ramírez",
  cultivo: "Maíz",
  variedad: "Híbrido",
  superficie: "12.5 ha",
  ubicacion: "San Luis Potosí, México",
  siembra: "15 Jun 2026",
  etapa: "V6",
  riego: "Goteo",
  suelo: "Franco arcilloso",
  estado: "Estable",
};

const indicadores = [
  {
    nombre: "NDVI",
    valor: "0.82",
    descripcion: "Vigor vegetativo",
  },
  {
    nombre: "NDMI",
    valor: "0.61",
    descripcion: "Humedad vegetal",
  },
  {
    nombre: "Humedad",
    valor: "68%",
    descripcion: "Humedad estimada",
  },
  {
    nombre: "Temperatura",
    valor: "27 °C",
    descripcion: "Condición actual",
  },
];

const actividades = [
  {
    nombre: "Revisión de humedad",
    fecha: "20 Sep 2026",
    estado: "Completada",
  },
  {
    nombre: "Monitoreo satelital",
    fecha: "19 Sep 2026",
    estado: "Completada",
  },
  {
    nombre: "Revisión nutricional",
    fecha: "22 Sep 2026",
    estado: "Programada",
  },
];

export default function ParcelaDetallePage() {
  const { id } = useParams();
  const [pestana, setPestana] = useState("Resumen");

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* REGRESAR */}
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
              Expediente de parcela · ID {id || "001"}
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight">
              {parcela.nombre}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-white/40">
              <span>{parcela.productor}</span>
              <span>•</span>
              <span>{parcela.cultivo}</span>
              <span>•</span>
              <span>{parcela.superficie}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-[9px] font-black text-emerald-300">
              ● {parcela.estado}
            </span>

            <button className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-[10px] font-black text-white/55 transition hover:bg-white/[0.06] hover:text-white">
              Editar parcela
            </button>
          </div>
        </div>

        {/* DATOS PRINCIPALES */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Ubicación
            </p>

            <p className="mt-2 text-xs font-bold text-white/70">
              {parcela.ubicacion}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Fecha de siembra
            </p>

            <p className="mt-2 text-xs font-bold text-white/70">
              {parcela.siembra}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Etapa fenológica
            </p>

            <p className="mt-2 text-xs font-bold text-emerald-300">
              {parcela.etapa}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Sistema de riego
            </p>

            <p className="mt-2 text-xs font-bold text-white/70">
              {parcela.riego}
            </p>
          </div>
        </div>
      </div>

      {/* INDICADORES */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {indicadores.map((indicador) => (
          <div
            key={indicador.nombre}
            className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
                {indicador.nombre}
              </p>

              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>

            <p className="mt-3 text-3xl font-black text-white/90">
              {indicador.valor}
            </p>

            <p className="mt-1 text-[10px] text-white/30">
              {indicador.descripcion}
            </p>
          </div>
        ))}
      </div>

      {/* PESTAÑAS */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-white/[0.07] pb-3">
        {["Resumen", "Monitoreo", "Actividades"].map((item) => (
          <button
            key={item}
            onClick={() => setPestana(item)}
            className={`rounded-xl px-4 py-2.5 text-[10px] font-black transition ${
              pestana === item
                ? "bg-emerald-500 text-[#061b15]"
                : "bg-white/[0.025] text-white/40 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* RESUMEN */}
      {pestana === "Resumen" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* MAPA */}
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div>
                <p className="text-sm font-black">
                  Ubicación de la parcela
                </p>

                <p className="mt-1 text-[10px] text-white/30">
                  Vista espacial de referencia
                </p>
              </div>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[9px] font-black text-emerald-300">
                MAPA
              </span>
            </div>

            <div className="relative h-[360px] overflow-hidden bg-[#0a2920]">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute left-[10%] top-[15%] h-px w-[80%] bg-emerald-300/30" />
                <div className="absolute left-[10%] top-[35%] h-px w-[80%] bg-emerald-300/20" />
                <div className="absolute left-[10%] top-[55%] h-px w-[80%] bg-emerald-300/20" />
                <div className="absolute left-[10%] top-[75%] h-px w-[80%] bg-emerald-300/30" />

                <div className="absolute left-[20%] top-[5%] h-[90%] w-px bg-emerald-300/20" />
                <div className="absolute left-[40%] top-[5%] h-[90%] w-px bg-emerald-300/20" />
                <div className="absolute left-[60%] top-[5%] h-[90%] w-px bg-emerald-300/20" />
                <div className="absolute left-[80%] top-[5%] h-[90%] w-px bg-emerald-300/20" />
              </div>

              <div className="absolute left-[25%] top-[25%] h-[52%] w-[48%] rotate-[-7deg] rounded-[35%] border-2 border-emerald-300/70 bg-emerald-400/10 shadow-[0_0_50px_rgba(52,211,153,0.08)]">
                <div className="absolute inset-4 rounded-[30%] border border-emerald-300/20" />

                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-sm font-black text-[#061b15] shadow-lg">
                    ●
                  </span>

                  <span className="mt-2 rounded-lg bg-[#061b15]/90 px-2.5 py-1 text-[9px] font-black text-emerald-300">
                    {parcela.nombre}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/[0.08] bg-[#061b15]/90 px-3 py-2 backdrop-blur">
                <p className="text-[8px] font-black uppercase tracking-wider text-white/30">
                  Superficie
                </p>

                <p className="mt-1 text-xs font-black text-white/80">
                  {parcela.superficie}
                </p>
              </div>

              <div className="absolute right-4 top-4 rounded-xl border border-white/[0.08] bg-[#061b15]/90 px-3 py-2 backdrop-blur">
                <p className="text-[8px] font-black uppercase tracking-wider text-white/30">
                  Coordenadas
                </p>

                <p className="mt-1 text-[10px] font-bold text-white/60">
                  22.156° N · 100.985° O
                </p>
              </div>
            </div>
          </div>

          {/* INFORMACIÓN */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Información agronómica
            </p>

            <h2 className="mt-2 text-lg font-black">
              Características
            </h2>

            <div className="mt-5 space-y-2">
              {[
                ["Cultivo", parcela.cultivo],
                ["Variedad", parcela.variedad],
                ["Superficie", parcela.superficie],
                ["Etapa", parcela.etapa],
                ["Riego", parcela.riego],
                ["Tipo de suelo", parcela.suelo],
                ["Fecha de siembra", parcela.siembra],
              ].map(([nombre, valor]) => (
                <div
                  key={nombre}
                  className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3"
                >
                  <span className="text-[9px] font-black uppercase text-white/25">
                    {nombre}
                  </span>

                  <span className="text-xs font-bold text-white/70">
                    {valor}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] p-4">
              <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
                Lectura actual
              </p>

              <p className="mt-2 text-xs leading-5 text-white/45">
                Los indicadores actuales muestran una condición
                estable de la parcela. Se recomienda mantener el
                seguimiento de humedad y vigor vegetativo.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MONITOREO */}
      {pestana === "Monitoreo" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Indicadores
            </p>

            <h2 className="mt-2 text-lg font-black">
              Estado del cultivo
            </h2>

            <div className="mt-5 space-y-4">
              {[
                ["Vigor vegetativo", "82%", "NDVI"],
                ["Humedad vegetal", "61%", "NDMI"],
                ["Humedad estimada", "68%", "Suelo"],
                ["Temperatura", "27 °C", "Clima"],
              ].map(([nombre, valor, fuente]) => (
                <div key={nombre}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/45">
                      {nombre}
                    </span>

                    <span className="text-xs font-black text-white/75">
                      {valor}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{
                        width:
                          fuente === "Clima"
                            ? "72%"
                            : valor,
                      }}
                    />
                  </div>

                  <p className="mt-1 text-[8px] font-bold uppercase text-white/20">
                    Fuente · {fuente}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Interpretación
            </p>

            <h2 className="mt-2 text-lg font-black">
              Lectura de monitoreo
            </h2>

            <div className="mt-5 space-y-3">
              {[
                "Vigor vegetativo dentro de condición favorable.",
                "Humedad vegetal estable para la etapa actual.",
                "No se observan señales críticas en los indicadores.",
                "Mantener seguimiento periódico de la parcela.",
              ].map((texto) => (
                <div
                  key={texto}
                  className="flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300">
                    ✓
                  </span>

                  <p className="text-xs leading-5 text-white/45">
                    {texto}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVIDADES */}
      {pestana === "Actividades" && (
        <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-sm font-black">
            Actividades de la parcela
          </p>

          <p className="mt-1 text-[10px] text-white/30">
            Historial reciente de seguimiento y operación.
          </p>

          <div className="mt-5 space-y-3">
            {actividades.map((actividad) => (
              <div
                key={`${actividad.nombre}-${actividad.fecha}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-xs font-black text-white/80">
                    {actividad.nombre}
                  </p>

                  <p className="mt-1 text-[10px] text-white/30">
                    {actividad.fecha}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full border px-3 py-1.5 text-[9px] font-black ${
                    actividad.estado === "Completada"
                      ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                      : "border-blue-400/20 bg-blue-500/10 text-blue-300"
                  }`}
                >
                  {actividad.estado}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}