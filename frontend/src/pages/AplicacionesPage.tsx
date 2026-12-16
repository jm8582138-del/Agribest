import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api";
import ModalFormulario, { type Valores } from "../components/ModalFormulario";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  nombreCultivo,
  type CultivoApi,
  type ParcelaApi,
} from "../datos";
import { useParcelas } from "../useParcelas";

type AplicacionApi = {
  id: number;
  applicationDate: string;
  product?: string | null;
  dose?: string | null;
  lot?: string | null;
  volume?: string | null;
  method?: string | null;
  notes?: string | null;
  completed: boolean;
  parcelId: number;
  parcel?: ParcelaApi | null;
  planting?: CultivoApi | null;
  recommendation?: { id: number; objective?: string | null } | null;
};

type Aplicacion = {
  id: number;
  producto: string;
  tipo: string;
  parcela: string;
  parcelId: number;
  cultivo: string;
  dosis: string;
  fecha: string;
  fechaIso: string;
  responsable: string;
  estado: "Aplicada" | "Programada";
};

const convertirAplicacion = (a: AplicacionApi): Aplicacion => ({
  id: a.id,
  producto: a.product || "Sin producto",
  tipo: a.method || "Sin tipo",
  parcela: a.parcel?.name ?? `Parcela ${a.parcelId}`,
  parcelId: a.parcelId,
  cultivo: nombreCultivo(a.planting),
  dosis: a.dose || "—",
  fecha: formatearFecha(a.applicationDate),
  fechaIso: a.applicationDate,
  responsable: a.parcel?.producer?.name ?? "Sin productor",
  estado: a.completed ? "Aplicada" : "Programada",
});

export default function AplicacionesPage() {
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [aplicaciones, setAplicaciones] = useState<Aplicacion[]>([]);
  const [recomendaciones, setRecomendaciones] = useState<
    { id: number; objective?: string | null; parcelId: number }[]
  >([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [modalNueva, setModalNueva] = useState(false);
  const [parcelaFormulario, setParcelaFormulario] = useState("");

  const { parcelas, opcionesParcelas, opcionesCultivos } = useParcelas();

  useEffect(() => {
    let cancelado = false;

    Promise.all([apiFetch("applications"), apiFetch("recommendations")])
      .then(async ([r1, r2]) => {
        if (!r1.ok) throw new Error(await leerError(r1));
        if (!r2.ok) throw new Error(await leerError(r2));
        return Promise.all([r1.json(), r2.json()]);
      })
      .then(([apps, recs]) => {
        if (cancelado) return;
        setAplicaciones((apps as AplicacionApi[]).map(convertirAplicacion));
        setRecomendaciones(recs);
      })
      .catch((e) => {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudieron cargar las aplicaciones."));
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  // Indicadores calculados con los datos reales
  const [ahora] = useState(() => Date.now());
  const semana = 7 * 24 * 60 * 60 * 1000;

  const totalAplicadas = aplicaciones.filter((a) => a.estado === "Aplicada").length;
  const totalProgramadas = aplicaciones.filter((a) => a.estado === "Programada").length;
  const estaSemana = aplicaciones.filter(
    (a) => Math.abs(new Date(a.fechaIso).getTime() - ahora) <= semana,
  ).length;
  const proximas7 = aplicaciones.filter((a) => {
    const t = new Date(a.fechaIso).getTime();
    return a.estado === "Programada" && t >= ahora - 24 * 60 * 60 * 1000 && t <= ahora + semana;
  }).length;

  const proxima =
    [...aplicaciones]
      .filter((a) => a.estado === "Programada")
      .sort((a, b) => a.fechaIso.localeCompare(b.fechaIso))[0] ?? null;

  const ultima =
    aplicaciones
      .filter((a) => a.estado === "Aplicada")
      .sort((a, b) => b.fechaIso.localeCompare(a.fechaIso))[0] ?? null;

  const cobertura =
    parcelas.length > 0
      ? Math.round(
          (new Set(aplicaciones.map((a) => a.parcelId)).size / parcelas.length) * 100,
        )
      : 0;

  const tipos = useMemo(() => {
    const colores = ["bg-emerald-400", "bg-lime-400", "bg-yellow-400", "bg-blue-400", "bg-purple-400"];
    const conteo = new Map<string, number>();
    aplicaciones.forEach((a) => conteo.set(a.tipo, (conteo.get(a.tipo) ?? 0) + 1));

    return [...conteo.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tipo, total], i) => [
        tipo,
        `${Math.round((total / aplicaciones.length) * 100)}%`,
        colores[i],
      ]);
  }, [aplicaciones]);

  const marcarAplicada = async (id: number) => {
    try {
      const r = await apiFetch(`applications/${id}`, {
        method: "PUT",
        body: JSON.stringify({ completed: true }),
      });
      if (!r.ok) throw new Error(await leerError(r));
      const nueva = convertirAplicacion(await r.json());
      setAplicaciones((actuales) => actuales.map((a) => (a.id === id ? nueva : a)));
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo actualizar."));
    }
  };

  const eliminar = async (id: number) => {
    if (!window.confirm("¿Eliminar esta aplicación?")) return;

    try {
      const r = await apiFetch(`applications/${id}`, { method: "DELETE" });
      if (!r.ok) throw new Error(await leerError(r));
      setAplicaciones((actuales) => actuales.filter((a) => a.id !== id));
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo eliminar."));
    }
  };

  const crear = async (v: Valores) => {
    const texto = (campo: string) => String(v[campo] ?? "").trim() || undefined;

    const r = await apiFetch("applications", {
      method: "POST",
      body: JSON.stringify({
        parcelId: Number(v.parcelId),
        plantingId: v.plantingId ? Number(v.plantingId) : undefined,
        recommendationId: v.recommendationId ? Number(v.recommendationId) : undefined,
        applicationDate: String(v.applicationDate),
        product: texto("product"),
        method: texto("method"),
        dose: texto("dose"),
        volume: texto("volume"),
        lot: texto("lot"),
        weatherConditions: texto("weatherConditions"),
        notes: texto("notes"),
        completed: Boolean(v.completed),
      }),
    });

    if (!r.ok) throw new Error(await leerError(r));

    const nueva = convertirAplicacion(await r.json());
    setAplicaciones((actuales) => [nueva, ...actuales]);
    setModalNueva(false);
  };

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

        <button
          type="button"
          onClick={() => {
            setParcelaFormulario("");
            setModalNueva(true);
          }}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
        >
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
            {aplicaciones.length}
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
            {totalAplicadas}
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
            {totalProgramadas}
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
            {estaSemana}
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Actividades
          </p>
        </div>
      </div>

      {cargando && (
        <p className="mt-4 text-xs text-white/50">Cargando aplicaciones...</p>
      )}

      {mensaje && (
        <p className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
          {mensaje}
        </p>
      )}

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
              ...tipos.map(([tipo]) => tipo),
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

                <div className="mt-2 flex gap-2">
                  {aplicacion.estado === "Programada" && (
                    <button
                      type="button"
                      onClick={() => marcarAplicada(aplicacion.id)}
                      className="text-[8px] font-black text-emerald-300 hover:underline"
                    >
                      Marcar aplicada
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => eliminar(aplicacion.id)}
                    className="text-[8px] font-black text-red-300 hover:underline"
                  >
                    Eliminar
                  </button>
                </div>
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

            {proxima ? (
              <>
                <h2 className="mt-2 text-xl font-black">{proxima.tipo}</h2>

                <p className="mt-1 text-[10px] text-white/35">
                  {proxima.parcela} · {proxima.cultivo}
                </p>

                <div className="mt-5 space-y-3 rounded-2xl bg-white/[0.05] p-4 text-[9px]">
                  <div className="flex justify-between">
                    <span className="text-white/30">Producto</span>
                    <span className="font-black">{proxima.producto}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/30">Dosis</span>
                    <span className="font-black">{proxima.dosis}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/30">Fecha</span>
                    <span className="font-black text-yellow-300">{proxima.fecha}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => marcarAplicada(proxima.id)}
                  className="mt-4 w-full rounded-xl border border-yellow-400/10 bg-yellow-400/[0.05] py-3 text-[9px] font-black text-yellow-300"
                >
                  Marcar como aplicada ✓
                </button>
              </>
            ) : (
              <p className="mt-2 text-xs text-white/50">No hay aplicaciones programadas.</p>
            )}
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
              {tipos.map(([tipo, porcentaje, color]) => (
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
            {ultima ? ultima.producto : "Sin registros"}
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            {ultima ? `${ultima.parcela} · ${ultima.cultivo} · ${ultima.dosis}` : "Aún no hay aplicaciones realizadas"}
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Próximas 7 días
          </p>

          <p className="mt-3 text-2xl font-black">
            {proximas7}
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
            {cobertura}%
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Parcelas con aplicaciones registradas
          </p>
        </div>
      </div>
      {modalNueva && (
        <ModalFormulario
          titulo="Registrar aplicación"
          subtitulo="Registra un producto aplicado o programado en una parcela."
          textoGuardar="Guardar aplicación"
          valoresIniciales={{ applicationDate: new Date().toISOString().slice(0, 10), completed: false }}
          onCerrar={() => setModalNueva(false)}
          onGuardar={crear}
          alCambiar={(nombre, valores) => {
            if (nombre !== "parcelId") return valores;
            setParcelaFormulario(String(valores.parcelId));
            return { ...valores, plantingId: "", recommendationId: "" };
          }}
          campos={[
            {
              nombre: "parcelId",
              etiqueta: "Parcela",
              tipo: "select",
              requerido: true,
              opciones: opcionesParcelas,
              ayuda: opcionesParcelas.length === 0 ? "Primero registra una parcela." : undefined,
            },
            { nombre: "plantingId", etiqueta: "Cultivo", tipo: "select", opciones: opcionesCultivos(parcelaFormulario) },
            {
              nombre: "recommendationId",
              etiqueta: "Recomendación que se atiende",
              tipo: "select",
              opciones: recomendaciones
                .filter((r) => String(r.parcelId) === parcelaFormulario)
                .map((r) => ({ valor: String(r.id), texto: r.objective || `Recomendación ${r.id}` })),
            },
            { nombre: "applicationDate", etiqueta: "Fecha", tipo: "fecha", requerido: true },
            { nombre: "product", etiqueta: "Producto", tipo: "texto", requerido: true },
            {
              nombre: "method",
              etiqueta: "Tipo",
              tipo: "select",
              opciones: ["Fertilización", "Nutrición", "Protección", "Biológico", "Riego"].map((t) => ({ valor: t, texto: t })),
            },
            { nombre: "dose", etiqueta: "Dosis", tipo: "texto", placeholder: "Ej. 4 kg/ha" },
            { nombre: "volume", etiqueta: "Volumen de agua", tipo: "texto" },
            { nombre: "lot", etiqueta: "Lote del producto", tipo: "texto" },
            { nombre: "weatherConditions", etiqueta: "Condiciones del clima", tipo: "texto" },
            { nombre: "notes", etiqueta: "Notas", tipo: "area" },
            { nombre: "completed", etiqueta: "Ya se aplicó", tipo: "check" },
          ]}
        />
      )}
    </div>
  );
}