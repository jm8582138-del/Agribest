import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api";
import ModalFormulario, { type Valores } from "../components/ModalFormulario";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  prioridadValida,
  type ParcelaApi,
} from "../datos";
import { useParcelas } from "../useParcelas";

type AlertaApi = {
  id: number;
  type: string;
  title: string;
  description: string;
  severity: string;
  action?: string | null;
  status: string;
  createdAt: string;
  parcelId: number;
  parcel?: ParcelaApi | null;
};

type Alerta = {
  id: number;
  titulo: string;
  parcela: string;
  cultivo: string;
  productor: string;
  tipo: string;
  prioridad: "Alta" | "Media" | "Baja";
  estado: "Nueva" | "En revisión" | "Atendida";
  fecha: string;
  detalle: string;
};

const estadoDesdeApi = (status: string): Alerta["estado"] =>
  status === "resolved"
    ? "Atendida"
    : status === "in_review"
      ? "En revisión"
      : "Nueva";

const convertirAlerta = (a: AlertaApi): Alerta => ({
  id: a.id,
  titulo: a.title,
  parcela: a.parcel?.name ?? `Parcela ${a.parcelId}`,
  cultivo:
    a.parcel?.plantings?.map((c) => c.crop).join(", ") || "Sin cultivo",
  productor: a.parcel?.producer?.name ?? "Sin productor",
  tipo: a.type,
  prioridad: prioridadValida(a.severity),
  estado: estadoDesdeApi(a.status),
  fecha: formatearFecha(a.createdAt),
  detalle: a.action ? `${a.description}\n\nAcción sugerida: ${a.action}` : a.description,
});

export default function AlertasPage() {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [idSeleccionada, setIdSeleccionada] = useState<number | null>(null);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [modalNueva, setModalNueva] = useState(false);

  const { opcionesParcelas } = useParcelas();

  useEffect(() => {
    let cancelado = false;

    apiFetch("alerts")
      .then(async (r) => {
        if (!r.ok) throw new Error(await leerError(r));
        return r.json();
      })
      .then((datos: AlertaApi[]) => {
        if (!cancelado) setAlertas(datos.map(convertirAlerta));
      })
      .catch((e) => {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudieron cargar las alertas."));
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  const seleccionada = alertas.find((a) => a.id === idSeleccionada) ?? null;
  const setSeleccionada = (alerta: Alerta | null) =>
    setIdSeleccionada(alerta?.id ?? null);

  const alertasFiltradas = useMemo(() => {
    return alertas.filter((alerta) => {
      const coincideFiltro =
        filtro === "Todas" ||
        alerta.prioridad === filtro ||
        alerta.estado === filtro;

      const texto = `
        ${alerta.titulo}
        ${alerta.parcela}
        ${alerta.cultivo}
        ${alerta.productor}
        ${alerta.tipo}
      `.toLowerCase();

      return coincideFiltro && texto.includes(busqueda.toLowerCase());
    });
  }, [alertas, filtro, busqueda]);

  const nuevas = alertas.filter((a) => a.estado === "Nueva").length;
  const altas = alertas.filter((a) => a.prioridad === "Alta").length;
  const revision = alertas.filter(
    (a) => a.estado === "En revisión"
  ).length;
  const atendidas = alertas.filter(
    (a) => a.estado === "Atendida"
  ).length;

  const actualizarAlerta = async (id: number, datos: Record<string, unknown>) => {
    try {
      const r = await apiFetch(`alerts/${id}`, {
        method: "PUT",
        body: JSON.stringify(datos),
      });
      if (!r.ok) throw new Error(await leerError(r));

      const actualizada = convertirAlerta(await r.json());
      setAlertas((actuales) =>
        actuales.map((a) => (a.id === id ? actualizada : a))
      );
      setMensaje("");
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo actualizar la alerta."));
    }
  };

  const atenderAlerta = (id: number) =>
    actualizarAlerta(id, { status: "resolved" });

  const revisarAlerta = (id: number) =>
    actualizarAlerta(id, { status: "in_review" });

  const eliminarAlerta = async (id: number) => {
    if (!window.confirm("¿Eliminar esta alerta? Esta acción no se puede deshacer.")) return;

    try {
      const r = await apiFetch(`alerts/${id}`, { method: "DELETE" });
      if (!r.ok) throw new Error(await leerError(r));
      setAlertas((actuales) => actuales.filter((a) => a.id !== id));
      setIdSeleccionada(null);
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo eliminar la alerta."));
    }
  };

  const crearAlerta = async (v: Valores) => {
    const r = await apiFetch("alerts", {
      method: "POST",
      body: JSON.stringify({
        parcelId: Number(v.parcelId),
        title: String(v.title).trim(),
        type: String(v.type).trim(),
        severity: String(v.severity),
        description: String(v.description).trim(),
        action: String(v.action ?? "").trim() || undefined,
      }),
    });

    if (!r.ok) throw new Error(await leerError(r));

    const nueva = convertirAlerta(await r.json());
    setAlertas((actuales) => [nueva, ...actuales]);
    setIdSeleccionada(nueva.id);
    setModalNueva(false);
  };

  const prioridadClase = (prioridad: Alerta["prioridad"]) => {
    if (prioridad === "Alta") {
      return "bg-red-500/10 text-red-300 border-red-400/20";
    }

    if (prioridad === "Media") {
      return "bg-amber-500/10 text-amber-300 border-amber-400/20";
    }

    return "bg-emerald-500/10 text-emerald-300 border-emerald-400/20";
  };

  const estadoClase = (estado: Alerta["estado"]) => {
    if (estado === "Nueva") {
      return "bg-blue-500/10 text-blue-300 border-blue-400/20";
    }

    if (estado === "En revisión") {
      return "bg-amber-500/10 text-amber-300 border-amber-400/20";
    }

    return "bg-emerald-500/10 text-emerald-300 border-emerald-400/20";
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-emerald-300/60">
            AgriBest · Centro operativo
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight">
            Alertas
          </h1>

          <p className="mt-2 max-w-2xl text-sm font-medium text-white/45">
            Supervisa eventos que requieren revisión y seguimiento
            dentro de las unidades agrícolas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalNueva(true)}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
        >
          + Nueva alerta
        </button>

        <div className="hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/35">
            Estado del sistema
          </p>

          <div className="mt-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-bold text-emerald-300">
              Monitoreo activo
            </span>
          </div>
        </div>
      </div>

      {cargando && (
        <p className="mb-4 text-xs text-white/50">Cargando alertas...</p>
      )}

      {mensaje && (
        <p className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
          {mensaje}
        </p>
      )}

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/35">
            Alertas nuevas
          </p>

          <p className="mt-3 text-3xl font-black">{nuevas}</p>

          <p className="mt-1 text-[11px] font-medium text-blue-300/70">
            Requieren revisión
          </p>
        </div>

        <div className="rounded-3xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-red-200/40">
            Prioridad alta
          </p>

          <p className="mt-3 text-3xl font-black text-red-300">
            {altas}
          </p>

          <p className="mt-1 text-[11px] font-medium text-red-200/50">
            Atención prioritaria
          </p>
        </div>

        <div className="rounded-3xl border border-amber-400/10 bg-amber-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-amber-200/40">
            En revisión
          </p>

          <p className="mt-3 text-3xl font-black text-amber-300">
            {revision}
          </p>

          <p className="mt-1 text-[11px] font-medium text-amber-200/50">
            Seguimiento activo
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200/40">
            Atendidas
          </p>

          <p className="mt-3 text-3xl font-black text-emerald-300">
            {atendidas}
          </p>

          <p className="mt-1 text-[11px] font-medium text-emerald-200/50">
            Casos registrados
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap gap-2">
            {["Todas", "Alta", "Media", "Baja", "Nueva", "En revisión", "Atendida"].map(
              (opcion) => (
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
              )
            )}
          </div>

          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar alerta, parcela, productor..."
            className="w-full rounded-xl border border-white/[0.08] bg-black/10 px-4 py-2.5 text-xs font-medium text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40 xl:w-[290px]"
          />
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_350px]">
        {/* TABLA */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
            <div>
              <p className="text-sm font-black">
                Centro de alertas
              </p>

              <p className="mt-1 text-[10px] text-white/35">
                {alertasFiltradas.length} registros encontrados
              </p>
            </div>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[9px] font-black text-emerald-300">
              ACTIVO
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-left">
                  <th className="px-5 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Alerta
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Parcela
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Tipo
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Prioridad
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Estado
                  </th>

                  <th className="px-4 py-3 text-[9px] font-black uppercase tracking-wider text-white/25">
                    Fecha
                  </th>
                </tr>
              </thead>

              <tbody>
                {alertasFiltradas.map((alerta) => (
                  <tr
                    key={alerta.id}
                    onClick={() => setSeleccionada(alerta)}
                    className={`cursor-pointer border-b border-white/[0.05] transition hover:bg-white/[0.035] ${
                      seleccionada?.id === alerta.id
                        ? "bg-emerald-500/[0.06]"
                        : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-xs font-black ${
                            prioridadClase(alerta.prioridad)
                          }`}
                        >
                          !
                        </span>

                        <div>
                          <p className="text-xs font-black text-white/85">
                            {alerta.titulo}
                          </p>

                          <p className="mt-1 text-[10px] text-white/30">
                            {alerta.productor}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-bold text-white/70">
                        {alerta.parcela}
                      </p>

                      <p className="mt-1 text-[10px] text-white/30">
                        {alerta.cultivo}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[9px] font-bold text-white/50">
                        {alerta.tipo}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[9px] font-black ${prioridadClase(
                          alerta.prioridad
                        )}`}
                      >
                        {alerta.prioridad}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[9px] font-black ${estadoClase(
                          alerta.estado
                        )}`}
                      >
                        {alerta.estado}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[10px] font-medium text-white/35">
                      {alerta.fecha}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {alertasFiltradas.length === 0 && (
            <div className="px-5 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-lg">
                ✓
              </div>

              <p className="mt-3 text-sm font-black text-white/70">
                No hay alertas con estos filtros
              </p>

              <p className="mt-1 text-xs text-white/30">
                Prueba con otro criterio de búsqueda.
              </p>
            </div>
          )}
        </div>

        {/* DETALLE */}
        <aside className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          {seleccionada ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                    Detalle de alerta
                  </p>

                  <h2 className="mt-2 text-lg font-black leading-tight">
                    {seleccionada.titulo}
                  </h2>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-black ${prioridadClase(
                    seleccionada.prioridad
                  )}`}
                >
                  {seleccionada.prioridad}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Parcela
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionada.parcela}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Cultivo
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionada.cultivo}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Tipo
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionada.tipo}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.035] p-3">
                  <p className="text-[8px] font-black uppercase text-white/25">
                    Fecha
                  </p>

                  <p className="mt-1 text-xs font-black text-white/75">
                    {seleccionada.fecha}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/[0.07] bg-black/10 p-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Descripción
                </p>

                <p className="mt-2 whitespace-pre-line text-xs leading-5 text-white/50">
                  {seleccionada.detalle}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Responsable
                </p>

                <p className="mt-2 text-xs font-bold text-white/70">
                  {seleccionada.productor}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Estado actual
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-[9px] font-black ${estadoClase(
                    seleccionada.estado
                  )}`}
                >
                  {seleccionada.estado}
                </span>
              </div>

              {seleccionada.estado !== "Atendida" && (
                <button
                  onClick={() => atenderAlerta(seleccionada.id)}
                  className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400"
                >
                  Marcar como atendida
                </button>
              )}

              {seleccionada.estado === "Nueva" && (
                <button
                  onClick={() => revisarAlerta(seleccionada.id)}
                  className="mt-3 w-full rounded-xl border border-amber-400/20 bg-amber-500/10 px-4 py-3 text-xs font-black text-amber-300 transition hover:bg-amber-500/20"
                >
                  Marcar en revisión
                </button>
              )}

              <button
                onClick={() => eliminarAlerta(seleccionada.id)}
                className="mt-3 w-full rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-xs font-black text-red-300 transition hover:bg-red-500/20"
              >
                Eliminar alerta
              </button>
            </>
          ) : (
            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] text-xl">
                !
              </div>

              <p className="mt-4 text-sm font-black text-white/70">
                Selecciona una alerta
              </p>

              <p className="mt-2 max-w-[240px] text-xs leading-5 text-white/30">
                Selecciona un registro para consultar su detalle y
                gestionar su seguimiento.
              </p>
            </div>
          )}
        </aside>
      </div>
      {modalNueva && (
        <ModalFormulario
          titulo="Nueva alerta"
          subtitulo="Registra un evento que requiere seguimiento en una parcela."
          textoGuardar="Guardar alerta"
          valoresIniciales={{ severity: "Media" }}
          onCerrar={() => setModalNueva(false)}
          onGuardar={crearAlerta}
          campos={[
            {
              nombre: "parcelId",
              etiqueta: "Parcela",
              tipo: "select",
              requerido: true,
              opciones: opcionesParcelas,
              ayuda: opcionesParcelas.length === 0 ? "Primero registra una parcela." : undefined,
            },
            { nombre: "title", etiqueta: "Título", tipo: "texto", requerido: true, placeholder: "Ej. Humedad del suelo baja" },
            { nombre: "type", etiqueta: "Tipo", tipo: "texto", requerido: true, placeholder: "Ej. Estrés hídrico, Plaga, Nutrición" },
            {
              nombre: "severity",
              etiqueta: "Prioridad",
              tipo: "select",
              requerido: true,
              opciones: ["Alta", "Media", "Baja"].map((p) => ({ valor: p, texto: p })),
            },
            { nombre: "description", etiqueta: "Descripción", tipo: "area", requerido: true },
            { nombre: "action", etiqueta: "Acción sugerida", tipo: "area" },
          ]}
        />
      )}
    </div>
  );
}