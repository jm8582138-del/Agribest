import { useState } from "react";

type Recomendacion = {
  id: number;
  titulo: string;
  descripcion: string;
  parcela: string;
  cultivo: string;
  prioridad: "Alta" | "Media" | "Baja";
  categoria: string;
  fecha: string;
  estado: "Pendiente" | "En seguimiento" | "Completada";
};

const recomendaciones: Recomendacion[] = [
  {
    id: 1,
    titulo: "Revisar humedad del suelo",
    descripcion:
      "Verificar la disponibilidad de agua y evaluar una posible aplicación de riego.",
    parcela: "San Miguel",
    cultivo: "Chile",
    prioridad: "Alta",
    categoria: "Riego",
    fecha: "Hoy",
    estado: "Pendiente",
  },
  {
    id: 2,
    titulo: "Realizar revisión nutricional",
    descripcion:
      "Evaluar posibles deficiencias y revisar el desarrollo vegetativo del cultivo.",
    parcela: "Santa Elena",
    cultivo: "Maíz",
    prioridad: "Media",
    categoria: "Nutrición",
    fecha: "Hoy",
    estado: "En seguimiento",
  },
  {
    id: 3,
    titulo: "Monitorear zona de variación",
    descripcion:
      "Realizar recorrido de campo en la zona con menor vigor vegetativo.",
    parcela: "El Rosario",
    cultivo: "Maíz",
    prioridad: "Media",
    categoria: "Monitoreo",
    fecha: "Mañana",
    estado: "Pendiente",
  },
  {
    id: 4,
    titulo: "Registrar aplicación",
    descripcion:
      "Actualizar la bitácora después de completar la aplicación programada.",
    parcela: "Los Pinos",
    cultivo: "Frijol",
    prioridad: "Baja",
    categoria: "Bitácora",
    fecha: "23 Sep",
    estado: "Pendiente",
  },
  {
    id: 5,
    titulo: "Validar condición del cultivo",
    descripcion:
      "Comparar los indicadores actuales con la última medición disponible.",
    parcela: "La Palma",
    cultivo: "Maíz",
    prioridad: "Baja",
    categoria: "Seguimiento",
    fecha: "24 Sep",
    estado: "Completada",
  },
];

export default function RecomendacionesPage() {
  const [filtro, setFiltro] = useState("Todas");

  const filtradas =
    filtro === "Todas"
      ? recomendaciones
      : recomendaciones.filter(
          (recomendacion) => recomendacion.prioridad === filtro,
        );

  const colorPrioridad = (
    prioridad: Recomendacion["prioridad"],
  ) => {
    if (prioridad === "Alta") {
      return "bg-red-400/10 text-red-300";
    }

    if (prioridad === "Media") {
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
            Manejo y seguimiento
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            ✅ Recomendaciones
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Organiza las acciones sugeridas para mejorar el
            manejo y seguimiento de tus parcelas.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400">
          + Nueva recomendación
        </button>
      </div>

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Recomendaciones
          </p>

          <p className="mt-2 text-3xl font-black">
            18
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Registradas
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Prioridad alta
          </p>

          <p className="mt-2 text-3xl font-black text-red-300">
            3
          </p>

          <p className="mt-1 text-[9px] text-red-300">
            Requieren atención
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            En seguimiento
          </p>

          <p className="mt-2 text-3xl font-black text-yellow-300">
            7
          </p>

          <p className="mt-1 text-[9px] text-yellow-300">
            Acciones activas
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Completadas
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            8
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Acciones realizadas
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="mt-6 flex gap-2 overflow-x-auto">
        {["Todas", "Alta", "Media", "Baja"].map((opcion) => (
          <button
            key={opcion}
            onClick={() => setFiltro(opcion)}
            className={`whitespace-nowrap rounded-xl px-4 py-3 text-[10px] font-black transition ${
              filtro === opcion
                ? "bg-emerald-500 text-[#062118]"
                : "border border-white/[0.08] bg-white/[0.035] text-white/40 hover:bg-white/[0.07]"
            }`}
          >
            {opcion === "Todas"
              ? "Todas"
              : `Prioridad ${opcion}`}
          </button>
        ))}
      </div>

      {/* CONTENIDO */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* LISTADO */}
        <div className="space-y-3">
          {filtradas.map((recomendacion) => (
            <div
              key={recomendacion.id}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 transition hover:border-emerald-400/10 hover:bg-white/[0.045]"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                {/* ICONO */}
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl ${colorPrioridad(
                    recomendacion.prioridad,
                  )}`}
                >
                  {recomendacion.categoria === "Riego"
                    ? "💧"
                    : recomendacion.categoria === "Nutrición"
                      ? "🌱"
                      : recomendacion.categoria === "Monitoreo"
                        ? "🛰️"
                        : recomendacion.categoria === "Bitácora"
                          ? "📓"
                          : "✓"}
                </div>

                {/* INFORMACIÓN */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-black">
                          {recomendacion.titulo}
                        </h2>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[7px] font-black ${colorPrioridad(
                            recomendacion.prioridad,
                          )}`}
                        >
                          {recomendacion.prioridad}
                        </span>
                      </div>

                      <p className="mt-2 max-w-2xl text-[10px] leading-4 text-white/35">
                        {recomendacion.descripcion}
                      </p>
                    </div>

                    <span
                      className={`h-fit rounded-full px-2.5 py-1 text-[7px] font-black ${
                        recomendacion.estado ===
                        "Completada"
                          ? "bg-emerald-400/10 text-emerald-300"
                          : recomendacion.estado ===
                              "En seguimiento"
                            ? "bg-yellow-400/10 text-yellow-300"
                            : "bg-white/[0.06] text-white/40"
                      }`}
                    >
                      {recomendacion.estado}
                    </span>
                  </div>

                  {/* DATOS */}
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div>
                      <p className="text-[8px] uppercase text-white/20">
                        Parcela
                      </p>

                      <p className="mt-1 text-[9px] font-black">
                        {recomendacion.parcela}
                      </p>
                    </div>

                    <div>
                      <p className="text-[8px] uppercase text-white/20">
                        Cultivo
                      </p>

                      <p className="mt-1 text-[9px] font-black">
                        {recomendacion.cultivo}
                      </p>
                    </div>

                    <div>
                      <p className="text-[8px] uppercase text-white/20">
                        Categoría
                      </p>

                      <p className="mt-1 text-[9px] font-black text-emerald-300">
                        {recomendacion.categoria}
                      </p>
                    </div>

                    <div>
                      <p className="text-[8px] uppercase text-white/20">
                        Fecha
                      </p>

                      <p className="mt-1 text-[9px] font-black">
                        {recomendacion.fecha}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ACCIÓN */}
                <button className="shrink-0 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-2.5 text-[9px] font-black text-white/45 transition hover:bg-emerald-500 hover:text-[#062118]">
                  Ver detalle →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* PANEL DERECHO */}
        <div className="space-y-5">
          {/* PRIORIDAD */}
          <div className="rounded-3xl border border-red-400/10 bg-gradient-to-br from-red-900/20 to-white/[0.025] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-red-300/50">
              Acción prioritaria
            </p>

            <h2 className="mt-2 text-xl font-black">
              Revisar San Miguel
            </h2>

            <p className="mt-1 text-[10px] text-white/35">
              Chile · Estrés hídrico
            </p>

            <div className="mt-5 rounded-2xl bg-white/[0.05] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-white/30">
                  Prioridad
                </span>

                <span className="text-[9px] font-black text-red-300">
                  ALTA
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[9px] text-white/30">
                  Humedad
                </span>

                <span className="text-[9px] font-black">
                  42%
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[9px] text-white/30">
                  NDVI
                </span>

                <span className="text-[9px] font-black text-red-300">
                  0.43
                </span>
              </div>
            </div>

            <button className="mt-4 w-full rounded-xl bg-red-500/10 py-3 text-[9px] font-black text-red-300">
              Abrir diagnóstico →
            </button>
          </div>

          {/* CATEGORÍAS */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <h3 className="font-black">
              Recomendaciones por categoría
            </h3>

            <p className="mt-1 text-[10px] text-white/30">
              Distribución actual
            </p>

            <div className="mt-5 space-y-4">
              {[
                ["Riego", "32%", "bg-blue-400"],
                ["Nutrición", "28%", "bg-emerald-400"],
                ["Monitoreo", "22%", "bg-yellow-400"],
                ["Seguimiento", "18%", "bg-purple-400"],
              ].map(([categoria, porcentaje, color]) => (
                <div key={categoria}>
                  <div className="flex justify-between">
                    <span className="text-[9px] text-white/50">
                      {categoria}
                    </span>

                    <span className="text-[9px] font-black">
                      {porcentaje}
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${color}`}
                      style={{
                        width: porcentaje,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FLUJO */}
          <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
              Flujo de trabajo
            </p>

            <div className="mt-4 space-y-3">
              {[
                ["1", "Detectar", true],
                ["2", "Analizar", true],
                ["3", "Recomendar", true],
                ["4", "Actuar", false],
                ["5", "Comprobar", false],
              ].map(([numero, nombre, activo]) => (
                <div
                  key={String(numero)}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-black ${
                      activo
                        ? "bg-emerald-500 text-[#062118]"
                        : "bg-white/[0.06] text-white/30"
                    }`}
                  >
                    {numero}
                  </div>

                  <span
                    className={`text-[9px] font-black ${
                      activo
                        ? "text-white"
                        : "text-white/30"
                    }`}
                  >
                    {nombre}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RESUMEN */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-red-300/50">
            Atención inmediata
          </p>

          <p className="mt-3 text-xl font-black">
            San Miguel
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Revisar humedad y condición del cultivo.
          </p>
        </div>

        <div className="rounded-3xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-yellow-300/50">
            Seguimiento
          </p>

          <p className="mt-3 text-xl font-black">
            7 acciones
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Se encuentran actualmente en proceso.
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
            Resultado
          </p>

          <p className="mt-3 text-xl font-black">
            8 completadas
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Acciones registradas como realizadas.
          </p>
        </div>
      </div>
    </div>
  );
}