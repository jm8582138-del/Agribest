import { useMemo, useState } from "react";

type Registro = {
  id: number;
  actividad: string;
  parcela: string;
  cultivo: string;
  responsable: string;
  tipo: string;
  fecha: string;
  estado: "Programada" | "En proceso" | "Completada";
  observacion: string;
};

const registrosIniciales: Registro[] = [
  {
    id: 1,
    actividad: "Revisión de humedad del suelo",
    parcela: "San Miguel",
    cultivo: "Chile",
    responsable: "José Hernández",
    tipo: "Monitoreo",
    fecha: "20 Sep 2026",
    estado: "En proceso",
    observacion:
      "Verificar humedad en los sectores con mayor variación y registrar evidencia de campo.",
  },
  {
    id: 2,
    actividad: "Aplicación de fertilizante",
    parcela: "El Rosario",
    cultivo: "Maíz",
    responsable: "María González",
    tipo: "Nutrición",
    fecha: "21 Sep 2026",
    estado: "Programada",
    observacion:
      "Aplicación programada de fertilizante nitrogenado de acuerdo con el programa de manejo.",
  },
  {
    id: 3,
    actividad: "Inspección visual del cultivo",
    parcela: "Santa Elena",
    cultivo: "Maíz",
    responsable: "Roberto López",
    tipo: "Monitoreo",
    fecha: "20 Sep 2026",
    estado: "Completada",
    observacion:
      "Se realizó recorrido de campo y se registraron zonas con variación de vigor.",
  },
  {
    id: 4,
    actividad: "Registro de aplicación",
    parcela: "Los Pinos",
    cultivo: "Frijol",
    responsable: "Ana Martínez",
    tipo: "Bitácora",
    fecha: "19 Sep 2026",
    estado: "Completada",
    observacion:
      "Aplicación registrada correctamente con producto, dosis y superficie tratada.",
  },
  {
    id: 5,
    actividad: "Seguimiento de condición del cultivo",
    parcela: "La Palma",
    cultivo: "Maíz",
    responsable: "Carlos Ramírez",
    tipo: "Seguimiento",
    fecha: "22 Sep 2026",
    estado: "Programada",
    observacion:
      "Realizar nueva revisión para comparar el comportamiento con el monitoreo anterior.",
  },
];

export default function BitacoraPage() {
  const [registros, setRegistros] = useState(registrosIniciales);
  const [filtro, setFiltro] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState<Registro | null>(null);

  const registrosFiltrados = useMemo(() => {
    return registros.filter((registro) => {
      const coincideFiltro =
        filtro === "Todos" || registro.estado === filtro;

      const texto = `
        ${registro.actividad}
        ${registro.parcela}
        ${registro.cultivo}
        ${registro.responsable}
        ${registro.tipo}
      `.toLowerCase();

      return (
        coincideFiltro &&
        texto.includes(busqueda.toLowerCase())
      );
    });
  }, [registros, filtro, busqueda]);

  const programadas = registros.filter(
    (r) => r.estado === "Programada"
  ).length;

  const proceso = registros.filter(
    (r) => r.estado === "En proceso"
  ).length;

  const completadas = registros.filter(
    (r) => r.estado === "Completada"
  ).length;

  const completarRegistro = (id: number) => {
    setRegistros((actuales) =>
      actuales.map((registro) =>
        registro.id === id
          ? { ...registro, estado: "Completada" }
          : registro
      )
    );

    if (seleccionado?.id === id) {
      setSeleccionado({
        ...seleccionado,
        estado: "Completada",
      });
    }
  };

  const estadoClase = (estado: Registro["estado"]) => {
    if (estado === "Programada") {
      return "border-blue-400/20 bg-blue-500/10 text-blue-300";
    }

    if (estado === "En proceso") {
      return "border-amber-400/20 bg-amber-500/10 text-amber-300";
    }

    return "border-emerald-400/20 bg-emerald-500/10 text-emerald-300";
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-emerald-300/60">
            AgriBest · Operación de campo
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight">
            Bitácora
          </h1>

          <p className="mt-2 max-w-2xl text-sm font-medium text-white/45">
            Registra y da seguimiento a las actividades realizadas
            en cada unidad agrícola.
          </p>
        </div>

        <button className="rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400">
          + Nuevo registro
        </button>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Registros totales
          </p>

          <p className="mt-3 text-3xl font-black">
            {registros.length}
          </p>

          <p className="mt-1 text-[11px] text-white/35">
            Actividades registradas
          </p>
        </div>

        <div className="rounded-3xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-blue-200/40">
            Programadas
          </p>

          <p className="mt-3 text-3xl font-black text-blue-300">
            {programadas}
          </p>

          <p className="mt-1 text-[11px] text-blue-200/45">
            Actividades pendientes
          </p>
        </div>

        <div className="rounded-3xl border border-amber-400/10 bg-amber-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-amber-200/40">
            En proceso
          </p>

          <p className="mt-3 text-3xl font-black text-amber-300">
            {proceso}
          </p>

          <p className="mt-1 text-[11px] text-amber-200/45">
            Seguimiento activo
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200/40">
            Completadas
          </p>

          <p className="mt-3 text-3xl font-black text-emerald-300">
            {completadas}
          </p>

          <p className="mt-1 text-[11px] text-emerald-200/45">
            Actividades finalizadas
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              "Todos",
              "Programada",
              "En proceso",
              "Completada",
            ].map((opcion) => (
              <button
                key={opcion}
                onClick={() => setFiltro(opcion)}
                className={`rounded-xl px-3 py-2 text-[10px] font-black transition ${
                  filtro === opcion
                    ? "bg-emerald-500 text-[#061b15]"
                    : "border border-white/[0.08] bg-white/[0.025] text-white/45 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>

          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar actividad, parcela, responsable..."
            className="w-full rounded-xl border border-white/[0.08] bg-black/10 px-4 py-2.5 text-xs font-medium text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40 xl:w-[300px]"
          />
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_350px]">
        {/* TABLA */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <p className="text-sm font-black">
              Actividades de campo
            </p>

            <p className="mt-1 text-[10px] text-white/30">
              {registrosFiltrados.length} registros encontrados
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-left">
                  <th className="px-5 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Actividad
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Parcela
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Tipo
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Responsable
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Fecha
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Estado
                  </th>
                </tr>
              </thead>

              <tbody>
                {registrosFiltrados.map((registro) => (
                  <tr
                    key={registro.id}
                    onClick={() => setSeleccionado(registro)}
                    className={`cursor-pointer border-b border-white/[0.05] transition hover:bg-white/[0.035] ${
                      seleccionado?.id === registro.id
                        ? "bg-emerald-500/[0.06]"
                        : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <p className="text-xs font-black text-white/85">
                        {registro.actividad}
                      </p>

                      <p className="mt-1 text-[10px] text-white/30">
                        {registro.cultivo}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-bold text-white/70">
                        {registro.parcela}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/50">
                        {registro.tipo}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-xs font-medium text-white/55">
                      {registro.responsable}
                    </td>

                    <td className="px-4 py-4 text-[10px] font-medium text-white/35">
                      {registro.fecha}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[9px] font-black ${estadoClase(
                          registro.estado
                        )}`}
                      >
                        {registro.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {registrosFiltrados.length === 0 && (
            <div className="px-5 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04]">
                ✓
              </div>

              <p className="mt-3 text-sm font-black text-white/70">
                No hay registros
              </p>

              <p className="mt-1 text-xs text-white/30">
                Prueba con otro filtro o búsqueda.
              </p>
            </div>
          )}
        </div>

        {/* DETALLE */}
        <aside className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          {seleccionado ? (
            <>
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                Detalle de actividad
              </p>

              <h2 className="mt-2 text-lg font-black leading-tight">
                {seleccionado.actividad}
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Parcela
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionado.parcela}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Cultivo
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionado.cultivo}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Tipo
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionado.tipo}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Fecha
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionado.fecha}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Responsable
                </p>

                <p className="mt-2 text-xs font-bold text-white/70">
                  {seleccionado.responsable}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Estado
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-[9px] font-black ${estadoClase(
                    seleccionado.estado
                  )}`}
                >
                  {seleccionado.estado}
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-white/[0.07] bg-black/10 p-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Observaciones
                </p>

                <p className="mt-2 text-xs leading-5 text-white/50">
                  {seleccionado.observacion}
                </p>
              </div>

              {seleccionado.estado !== "Completada" && (
                <button
                  onClick={() =>
                    completarRegistro(seleccionado.id)
                  }
                  className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400"
                >
                  Marcar como completada
                </button>
              )}
            </>
          ) : (
            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] text-xl">
                ◌
              </div>

              <p className="mt-4 text-sm font-black text-white/70">
                Selecciona una actividad
              </p>

              <p className="mt-2 max-w-[240px] text-xs leading-5 text-white/30">
                Selecciona un registro para consultar sus datos y
                actualizar su seguimiento.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}