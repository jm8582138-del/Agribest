import { useState } from "react";

type Aplicacion = {
  id: number;
  producto: string;
  tipo: string;
  parcela: string;
  cultivo: string;
  dosis: string;
  fecha: string;
  responsable: string;
  estado: "Aplicada" | "Programada";
};

const aplicaciones: Aplicacion[] = [
  {
    id: 1,
    producto: "AgriBest NPK 20-20-20",
    tipo: "Fertilización",
    parcela: "La Palma",
    cultivo: "Maíz",
    dosis: "4 kg/ha",
    fecha: "20 Sep 2026",
    responsable: "Carlos Ramírez",
    estado: "Aplicada",
  },
  {
    id: 2,
    producto: "Fertilizante Nitrogenado",
    tipo: "Nutrición",
    parcela: "El Rosario",
    cultivo: "Maíz",
    dosis: "120 kg/ha",
    fecha: "21 Sep 2026",
    responsable: "María González",
    estado: "Programada",
  },
  {
    id: 3,
    producto: "BioControl Plus",
    tipo: "Biológico",
    parcela: "San Miguel",
    cultivo: "Chile",
    dosis: "2 L/ha",
    fecha: "19 Sep 2026",
    responsable: "José Hernández",
    estado: "Aplicada",
  },
  {
    id: 4,
    producto: "AgriProtect",
    tipo: "Protección",
    parcela: "Los Pinos",
    cultivo: "Frijol",
    dosis: "1.5 L/ha",
    fecha: "18 Sep 2026",
    responsable: "Ana Martínez",
    estado: "Aplicada",
  },
  {
    id: 5,
    producto: "Micronutrientes Plus",
    tipo: "Nutrición",
    parcela: "Santa Elena",
    cultivo: "Maíz",
    dosis: "3 kg/ha",
    fecha: "23 Sep 2026",
    responsable: "Roberto López",
    estado: "Programada",
  },
];

export default function AplicacionesPage() {
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");

  const filtradas = aplicaciones.filter((aplicacion) => {
    const coincideBusqueda =
      aplicacion.producto
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      aplicacion.parcela
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      aplicacion.cultivo
        .toLowerCase()
        .includes(busqueda.toLowerCase());

    const coincideFiltro =
      filtro === "Todas" ||
      aplicacion.estado === filtro ||
      aplicacion.tipo === filtro;

    return coincideBusqueda && coincideFiltro;
  });

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">
      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Manejo agrícola
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            🧪 Aplicaciones
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Registra y consulta aplicaciones de fertilizantes,
            productos y tratamientos realizados en las parcelas.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400">
          + Registrar aplicación
        </button>
      </div>

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Aplicaciones
          </p>

          <p className="mt-2 text-3xl font-black">
            48
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Registradas
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Aplicadas
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            41
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Completadas
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Programadas
          </p>

          <p className="mt-2 text-3xl font-black text-yellow-300">
            7
          </p>

          <p className="mt-1 text-[9px] text-yellow-300">
            Próximas actividades
          </p>
        </div>

        <div className="rounded-2xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Esta semana
          </p>

          <p className="mt-2 text-3xl font-black">
            12
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Actividades
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto, parcela o cultivo..."
            className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/30"
          />

          <div className="flex gap-2 overflow-x-auto">
            {[
              "Todas",
              "Aplicada",
              "Programada",
              "Fertilización",
              "Nutrición",
              "Protección",
            ].map((opcion) => (
              <button
                key={opcion}
                onClick={() => setFiltro(opcion)}
                className={`whitespace-nowrap rounded-xl px-4 py-3 text-[9px] font-black transition ${
                  filtro === opcion
                    ? "bg-emerald-500 text-[#062118]"
                    : "border border-white/[0.08] bg-white/[0.03] text-white/40 hover:bg-white/[0.07]"
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
        {/* TABLA */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
            <div>
              <h2 className="font-black">
                Historial de aplicaciones
              </h2>

              <p className="mt-1 text-[10px] text-white/30">
                {filtradas.length} registros encontrados
              </p>
            </div>

            <button className="text-[9px] font-black text-emerald-300">
              Exportar ↓
            </button>
          </div>

          <div className="hidden grid-cols-6 gap-4 border-b border-white/[0.05] bg-white/[0.02] px-5 py-3 lg:grid">
            {[
              "Producto",
              "Parcela",
              "Cultivo",
              "Dosis",
              "Fecha",
              "Estado",
            ].map((titulo) => (
              <span
                key={titulo}
                className="text-[9px] font-black uppercase tracking-wider text-white/25"
              >
                {titulo}
              </span>
            ))}
          </div>

          {filtradas.map((aplicacion) => (
            <div
              key={aplicacion.id}
              className="grid grid-cols-1 gap-4 border-b border-white/[0.05] px-5 py-5 transition hover:bg-emerald-400/[0.025] lg:grid-cols-6 lg:items-center"
            >
              {/* PRODUCTO */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-lg">
                  🧪
                </div>

                <div>
                  <p className="text-xs font-black">
                    {aplicacion.producto}
                  </p>

                  <p className="mt-1 text-[8px] text-white/30">
                    {aplicacion.tipo}
                  </p>
                </div>
              </div>

              {/* PARCELA */}
              <div>
                <p className="text-[10px] font-black">
                  {aplicacion.parcela}
                </p>

                <p className="mt-1 text-[8px] text-white/25">
                  {aplicacion.responsable}
                </p>
              </div>

              {/* CULTIVO */}
              <div>
                <span className="rounded-lg bg-white/[0.05] px-2.5 py-1.5 text-[9px] font-bold text-white/55">
                  {aplicacion.cultivo}
                </span>
              </div>

              {/* DOSIS */}
              <div>
                <p className="text-sm font-black">
                  {aplicacion.dosis}
                </p>
              </div>

              {/* FECHA */}
              <div>
                <p className="text-[10px] font-bold text-white/60">
                  {aplicacion.fecha}
                </p>
              </div>

              {/* ESTADO */}
              <div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[8px] font-black ${
                    aplicacion.estado === "Aplicada"
                      ? "bg-emerald-400/10 text-emerald-300"
                      : "bg-yellow-400/10 text-yellow-300"
                  }`}
                >
                  {aplicacion.estado}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* PANEL DERECHO */}
        <div className="space-y-5">
          {/* PRÓXIMA */}
          <div className="rounded-3xl border border-yellow-400/10 bg-gradient-to-br from-yellow-900/20 to-white/[0.025] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-yellow-300/50">
              Próxima aplicación
            </p>

            <h2 className="mt-2 text-xl font-black">
              Fertilización
            </h2>

            <p className="mt-1 text-[10px] text-white/35">
              El Rosario · Maíz
            </p>

            <div className="mt-5 rounded-2xl bg-white/[0.05] p-4">
              <div className="flex justify-between">
                <span className="text-[9px] text-white/30">
                  Producto
                </span>

                <span className="text-[9px] font-black">
                  Fertilizante Nitrogenado
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-[9px] text-white/30">
                  Dosis
                </span>

                <span className="text-[9px] font-black">
                  120 kg/ha
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-[9px] text-white/30">
                  Fecha
                </span>

                <span className="text-[9px] font-black text-yellow-300">
                  21 Sep 2026
                </span>
              </div>
            </div>

            <button className="mt-4 w-full rounded-xl border border-yellow-400/10 bg-yellow-400/[0.05] py-3 text-[9px] font-black text-yellow-300">
              Ver aplicación →
            </button>
          </div>

          {/* TIPOS */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <h3 className="font-black">
              Distribución
            </h3>

            <p className="mt-1 text-[10px] text-white/30">
              Aplicaciones por tipo
            </p>

            <div className="mt-5 space-y-4">
              {[
                ["Fertilización", "38%", "bg-emerald-400"],
                ["Nutrición", "27%", "bg-lime-400"],
                ["Protección", "22%", "bg-yellow-400"],
                ["Biológico", "13%", "bg-blue-400"],
              ].map(([tipo, porcentaje, color]) => (
                <div key={tipo}>
                  <div className="flex justify-between">
                    <span className="text-[9px] font-bold text-white/50">
                      {tipo}
                    </span>

                    <span className="text-[9px] font-black">
                      {porcentaje}
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${color}`}
                      style={{ width: porcentaje }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONTROL */}
          <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
              Control de campo
            </p>

            <h3 className="mt-2 text-base font-black">
              Trazabilidad
            </h3>

            <p className="mt-2 text-[10px] leading-4 text-white/35">
              Cada aplicación queda asociada a una parcela,
              cultivo, responsable, producto, dosis y fecha.
            </p>

            <button className="mt-4 rounded-xl bg-emerald-500 px-4 py-2.5 text-[9px] font-black text-[#062118]">
              Ver trazabilidad →
            </button>
          </div>
        </div>
      </div>

      {/* RESUMEN */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
            Última aplicación
          </p>

          <p className="mt-3 text-base font-black">
            BioControl Plus
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            San Miguel · Chile · 2 L/ha
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Próximas 7 días
          </p>

          <p className="mt-3 text-2xl font-black">
            7
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Aplicaciones programadas
          </p>
        </div>

        <div className="rounded-3xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-blue-300/50">
            Cobertura
          </p>

          <p className="mt-3 text-2xl font-black">
            86%
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Parcelas con aplicaciones registradas
          </p>
        </div>
      </div>
    </div>
  );
}