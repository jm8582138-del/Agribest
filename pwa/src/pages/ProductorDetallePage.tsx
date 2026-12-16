import { useState } from "react";
import { Link, useParams } from "react-router-dom";

const productor = {
  nombre: "Carlos Ramírez",
  iniciales: "CR",
  telefono: "555 123 4567",
  correo: "carlos.ramirez@agribest.mx",
  ubicacion: "San Luis Potosí, México",
  hectareas: 24.5,
  parcelas: 3,
  cultivos: 2,
  estado: "Activo",
};

const parcelas = [
  {
    nombre: "La Palma",
    cultivo: "Maíz",
    superficie: "12.5 ha",
    estado: "Estable",
    ndvi: "0.82",
    humedad: "68%",
  },
  {
    nombre: "Los Pinos",
    cultivo: "Frijol",
    superficie: "7.0 ha",
    estado: "Vigilar",
    ndvi: "0.79",
    humedad: "65%",
  },
  {
    nombre: "El Rosario",
    cultivo: "Maíz",
    superficie: "5.0 ha",
    estado: "Estable",
    ndvi: "0.74",
    humedad: "61%",
  },
];

const actividades = [
  {
    actividad: "Revisión de humedad",
    parcela: "La Palma",
    fecha: "20 Sep 2026",
    estado: "Completada",
  },
  {
    actividad: "Monitoreo de cultivo",
    parcela: "Los Pinos",
    fecha: "19 Sep 2026",
    estado: "En proceso",
  },
  {
    actividad: "Aplicación nutricional",
    parcela: "El Rosario",
    fecha: "18 Sep 2026",
    estado: "Completada",
  },
];

export default function ProductorDetallePage() {
  const { id } = useParams();
  const [pestana, setPestana] = useState("Resumen");

  const estadoParcela = (estado: string) => {
    if (estado === "Estable") {
      return "border-emerald-400/20 bg-emerald-500/10 text-emerald-300";
    }

    if (estado === "Vigilar") {
      return "border-amber-400/20 bg-amber-500/10 text-amber-300";
    }

    return "border-red-400/20 bg-red-500/10 text-red-300";
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-6">
        <Link
          to="/ingeniero/productores"
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-emerald-300/60 transition hover:text-emerald-300"
        >
          ← Volver a productores
        </Link>
      </div>

      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-lg font-black shadow-lg shadow-emerald-950/20">
              {productor.iniciales}
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
                Expediente del productor
              </p>

              <h1 className="mt-1 text-2xl font-black tracking-tight">
                {productor.nombre}
              </h1>

              <p className="mt-1 text-xs text-white/35">
                Productor agrícola · ID {id || "001"}
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-[9px] font-black text-emerald-300">
            ● {productor.estado}
          </span>
        </div>

        {/* DATOS */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Teléfono
            </p>
            <p className="mt-2 text-xs font-bold text-white/70">
              {productor.telefono}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Correo
            </p>
            <p className="mt-2 truncate text-xs font-bold text-white/70">
              {productor.correo}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Ubicación
            </p>
            <p className="mt-2 text-xs font-bold text-white/70">
              {productor.ubicacion}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Superficie
            </p>
            <p className="mt-2 text-xs font-bold text-emerald-300">
              {productor.hectareas} ha
            </p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Parcelas
          </p>
          <p className="mt-3 text-3xl font-black">
            {productor.parcelas}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Unidades agrícolas
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Superficie
          </p>
          <p className="mt-3 text-3xl font-black">
            {productor.hectareas}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Hectáreas registradas
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Cultivos
          </p>
          <p className="mt-3 text-3xl font-black">
            {productor.cultivos}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Tipos registrados
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200/40">
            Condición general
          </p>
          <p className="mt-3 text-2xl font-black text-emerald-300">
            Estable
          </p>
          <p className="mt-1 text-[10px] text-emerald-200/40">
            Seguimiento activo
          </p>
        </div>
      </div>

      {/* PESTAÑAS */}
      <div className="mt-6 flex gap-2 border-b border-white/[0.07] pb-3">
        {["Resumen", "Parcelas", "Actividades"].map((item) => (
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
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Resumen agronómico
            </p>

            <h2 className="mt-2 text-lg font-black">
              Situación actual
            </h2>

            <p className="mt-3 text-xs leading-6 text-white/40">
              El productor cuenta con tres parcelas activas y dos
              tipos de cultivo registrados. Las unidades presentan
              condiciones generales estables, con una parcela que
              requiere seguimiento.
            </p>

            <div className="mt-5 space-y-3">
              {[
                ["Parcelas activas", "3"],
                ["Superficie total", "24.5 ha"],
                ["Cultivo principal", "Maíz"],
                ["Parcelas en seguimiento", "1"],
              ].map(([nombre, valor]) => (
                <div
                  key={nombre}
                  className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3"
                >
                  <span className="text-[10px] font-bold text-white/35">
                    {nombre}
                  </span>

                  <span className="text-xs font-black text-white/75">
                    {valor}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Última actividad
            </p>

            <h2 className="mt-2 text-lg font-black">
              Revisión de humedad
            </h2>

            <p className="mt-2 text-xs text-white/35">
              La Palma · 20 Sep 2026
            </p>

            <div className="mt-5 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] p-4">
              <p className="text-[9px] font-black uppercase text-emerald-300/50">
                Observación
              </p>

              <p className="mt-2 text-xs leading-5 text-white/45">
                La condición de humedad se mantiene dentro del rango
                esperado para el monitoreo actual.
              </p>
            </div>

            <button
              onClick={() => setPestana("Actividades")}
              className="mt-5 w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-xs font-black text-white/55 transition hover:bg-white/[0.06] hover:text-white"
            >
              Ver historial de actividades
            </button>
          </div>
        </div>
      )}

      {/* PARCELAS */}
      {pestana === "Parcelas" && (
        <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {parcelas.map((parcela) => (
            <div
              key={parcela.nombre}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                    Parcela
                  </p>

                  <h2 className="mt-1 text-lg font-black">
                    {parcela.nombre}
                  </h2>

                  <p className="mt-1 text-xs text-white/35">
                    {parcela.cultivo} · {parcela.superficie}
                  </p>
                </div>

                <span
                  className={`rounded-full border px-2.5 py-1 text-[9px] font-black ${estadoParcela(
                    parcela.estado
                  )}`}
                >
                  {parcela.estado}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    NDVI
                  </p>
                  <p className="mt-1 text-lg font-black text-white/80">
                    {parcela.ndvi}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Humedad
                  </p>
                  <p className="mt-1 text-lg font-black text-emerald-300">
                    {parcela.humedad}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ACTIVIDADES */}
      {pestana === "Actividades" && (
        <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-sm font-black">
            Historial de actividades
          </p>

          <p className="mt-1 text-[10px] text-white/30">
            Actividades recientes asociadas al productor.
          </p>

          <div className="mt-5 space-y-3">
            {actividades.map((actividad) => (
              <div
                key={`${actividad.actividad}-${actividad.fecha}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-xs font-black text-white/80">
                    {actividad.actividad}
                  </p>

                  <p className="mt-1 text-[10px] text-white/30">
                    {actividad.parcela} · {actividad.fecha}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full border px-3 py-1.5 text-[9px] font-black ${
                    actividad.estado === "Completada"
                      ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-400/20 bg-amber-500/10 text-amber-300"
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