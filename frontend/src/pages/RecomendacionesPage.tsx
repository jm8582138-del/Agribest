import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../api";
import ModalFormulario, { type Valores } from "../components/ModalFormulario";
import {
  formatearFecha,
  leerError,
  mensajeDeError,
  nombreCultivo,
  prioridadValida,
  type CultivoApi,
  type ParcelaApi,
} from "../datos";
import { useParcelas } from "../useParcelas";

type RecomendacionApi = {
  id: number;
  objective?: string | null;
  product?: string | null;
  technology?: string | null;
  dose?: string | null;
  timing?: string | null;
  applicationMethod?: string | null;
  precautions?: string | null;
  expectedResult?: string | null;
  type?: string | null;
  status: string;
  createdAt: string;
  parcelId: number;
  diagnosisId?: number | null;
  parcel?: ParcelaApi | null;
  planting?: CultivoApi | null;
  diagnosis?: { id: number; problemDescription: string; severity?: string } | null;
};

type DiagnosticoOpcion = {
  id: number;
  problemDescription: string;
  parcelId: number;
};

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
  diagnostico: string;
};

const estadoDesdeApi = (status: string): Recomendacion["estado"] =>
  status === "completed"
    ? "Completada"
    : status === "in_progress"
      ? "En seguimiento"
      : "Pendiente";

// Siguiente paso del flujo: Pendiente → En seguimiento → Completada
const siguienteEstado = (estado: Recomendacion["estado"]) =>
  estado === "Pendiente" ? "in_progress" : "completed";

const convertirRecomendacion = (r: RecomendacionApi): Recomendacion => {
  const detalles = [
    r.product && `Producto: ${r.product}`,
    r.dose && `Dosis: ${r.dose}`,
    r.timing && `Momento: ${r.timing}`,
    r.applicationMethod && `Método: ${r.applicationMethod}`,
    r.precautions && `Precauciones: ${r.precautions}`,
    r.expectedResult && `Resultado esperado: ${r.expectedResult}`,
  ].filter(Boolean);

  return {
    id: r.id,
    titulo: r.objective || r.product || "Recomendación sin título",
    descripcion: detalles.join(" · ") || "Sin detalles registrados.",
    parcela: r.parcel?.name ?? `Parcela ${r.parcelId}`,
    cultivo: nombreCultivo(r.planting),
    // La prioridad se toma del diagnóstico que originó la recomendación.
    prioridad: prioridadValida(r.diagnosis?.severity),
    categoria: r.type || "Seguimiento",
    fecha: formatearFecha(r.createdAt),
    estado: estadoDesdeApi(r.status),
    diagnostico: r.diagnosis?.problemDescription ?? "",
  };
};

export default function RecomendacionesPage() {
  const [filtro, setFiltro] = useState("Todas");
  const [recomendaciones, setRecomendaciones] = useState<Recomendacion[]>([]);
  const [diagnosticos, setDiagnosticos] = useState<DiagnosticoOpcion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [modalNueva, setModalNueva] = useState(false);

  const { opcionesParcelas, opcionesCultivos } = useParcelas();

  useEffect(() => {
    let cancelado = false;

    Promise.all([apiFetch("recommendations"), apiFetch("diagnoses")])
      .then(async ([r1, r2]) => {
        if (!r1.ok) throw new Error(await leerError(r1));
        if (!r2.ok) throw new Error(await leerError(r2));
        return Promise.all([r1.json(), r2.json()]);
      })
      .then(([recs, diags]: [RecomendacionApi[], DiagnosticoOpcion[]]) => {
        if (cancelado) return;
        setRecomendaciones(recs.map(convertirRecomendacion));
        setDiagnosticos(diags);
      })
      .catch((e) => {
        if (!cancelado) setMensaje(mensajeDeError(e, "No se pudieron cargar las recomendaciones."));
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  const filtradas =
    filtro === "Todas"
      ? recomendaciones
      : recomendaciones.filter(
          (recomendacion) => recomendacion.prioridad === filtro,
        );

  const totalAltas = recomendaciones.filter(
    (r) => r.prioridad === "Alta" && r.estado !== "Completada",
  ).length;
  const totalSeguimiento = recomendaciones.filter(
    (r) => r.estado === "En seguimiento",
  ).length;
  const totalCompletadas = recomendaciones.filter(
    (r) => r.estado === "Completada",
  ).length;

  // Recomendación más urgente sin completar
  const prioritaria =
    recomendaciones.find(
      (r) => r.prioridad === "Alta" && r.estado !== "Completada",
    ) ??
    recomendaciones.find((r) => r.estado !== "Completada") ??
    null;

  // Distribución real por categoría
  const categorias = useMemo(() => {
    const colores = ["bg-blue-400", "bg-emerald-400", "bg-yellow-400", "bg-purple-400", "bg-orange-400"];
    const conteo = new Map<string, number>();

    recomendaciones.forEach((r) =>
      conteo.set(r.categoria, (conteo.get(r.categoria) ?? 0) + 1),
    );

    return [...conteo.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([categoria, total], i) => [
        categoria,
        `${Math.round((total / recomendaciones.length) * 100)}%`,
        colores[i],
      ]);
  }, [recomendaciones]);

  const actualizar = async (id: number, datos: Record<string, unknown>) => {
    try {
      const r = await apiFetch(`recommendations/${id}`, {
        method: "PUT",
        body: JSON.stringify(datos),
      });
      if (!r.ok) throw new Error(await leerError(r));
      const nueva = convertirRecomendacion(await r.json());
      setRecomendaciones((actuales) =>
        actuales.map((x) => (x.id === id ? nueva : x)),
      );
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo actualizar."));
    }
  };

  const eliminar = async (id: number) => {
    if (!window.confirm("¿Eliminar esta recomendación?")) return;

    try {
      const r = await apiFetch(`recommendations/${id}`, { method: "DELETE" });
      if (!r.ok) throw new Error(await leerError(r));
      setRecomendaciones((actuales) => actuales.filter((x) => x.id !== id));
    } catch (e) {
      setMensaje(mensajeDeError(e, "No se pudo eliminar."));
    }
  };

  const crear = async (v: Valores) => {
    const texto = (campo: string) => String(v[campo] ?? "").trim() || undefined;

    const r = await apiFetch("recommendations", {
      method: "POST",
      body: JSON.stringify({
        parcelId: Number(v.parcelId),
        plantingId: v.plantingId ? Number(v.plantingId) : undefined,
        diagnosisId: v.diagnosisId ? Number(v.diagnosisId) : undefined,
        objective: texto("objective"),
        type: texto("type"),
        product: texto("product"),
        dose: texto("dose"),
        timing: texto("timing"),
        applicationMethod: texto("applicationMethod"),
        precautions: texto("precautions"),
        expectedResult: texto("expectedResult"),
      }),
    });

    if (!r.ok) throw new Error(await leerError(r));

    const nueva = convertirRecomendacion(await r.json());
    setRecomendaciones((actuales) => [nueva, ...actuales]);
    setModalNueva(false);
  };

  // Al cambiar de parcela se limpian cultivo y diagnóstico
  const alCambiar = (nombre: string, valores: Valores): Valores =>
    nombre === "parcelId"
      ? { ...valores, plantingId: "", diagnosisId: "" }
      : valores;

  const [parcelaFormulario, setParcelaFormulario] = useState("");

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

        <button
          type="button"
          onClick={() => {
            setParcelaFormulario("");
            setModalNueva(true);
          }}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
        >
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
            {recomendaciones.length}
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
            {totalAltas}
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
            {totalSeguimiento}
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
            {totalCompletadas}
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Acciones realizadas
          </p>
        </div>
      </div>

      {cargando && (
        <p className="mt-4 text-xs text-white/50">Cargando recomendaciones...</p>
      )}

      {mensaje && (
        <p className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
          {mensaje}
        </p>
      )}

      {!cargando && recomendaciones.length === 0 && (
        <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs text-white/50">
          Aún no hay recomendaciones. Usa "+ Nueva recomendación" para registrar la primera.
        </p>
      )}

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
                <div className="flex shrink-0 flex-col gap-2">
                  {recomendacion.estado !== "Completada" && (
                    <button
                      type="button"
                      onClick={() =>
                        actualizar(recomendacion.id, {
                          status: siguienteEstado(recomendacion.estado),
                        })
                      }
                      className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-2.5 text-[9px] font-black text-white/60 transition hover:bg-emerald-500 hover:text-[#062118]"
                    >
                      {recomendacion.estado === "Pendiente"
                        ? "Iniciar seguimiento →"
                        : "Marcar completada ✓"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => eliminar(recomendacion.id)}
                    className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-[9px] font-black text-red-300 transition hover:bg-red-500/20"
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
          {/* PRIORIDAD */}
          <div className="rounded-3xl border border-red-400/10 bg-gradient-to-br from-red-900/20 to-white/[0.025] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-red-300/50">
              Acción prioritaria
            </p>

            {prioritaria ? (
              <>
                <h2 className="mt-2 text-xl font-black">
                  {prioritaria.titulo}
                </h2>

                <p className="mt-1 text-[10px] text-white/35">
                  {prioritaria.parcela} · {prioritaria.cultivo}
                </p>

                <div className="mt-5 space-y-3 rounded-2xl bg-white/[0.05] p-4 text-[9px]">
                  <div className="flex items-center justify-between">
                    <span className="text-white/30">Prioridad</span>
                    <span className="font-black text-red-300">
                      {prioritaria.prioridad.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white/30">Estado</span>
                    <span className="font-black">{prioritaria.estado}</span>
                  </div>

                  {prioritaria.diagnostico && (
                    <p className="text-white/50">
                      Diagnóstico: {prioritaria.diagnostico}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <p className="mt-2 text-xs text-white/50">
                No hay recomendaciones pendientes.
              </p>
            )}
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
              {categorias.map(([categoria, porcentaje, color]) => (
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
      {modalNueva && (
        <ModalFormulario
          titulo="Nueva recomendación"
          subtitulo="Registra la acción sugerida para una parcela."
          textoGuardar="Guardar recomendación"
          valoresIniciales={{}}
          onCerrar={() => setModalNueva(false)}
          onGuardar={crear}
          alCambiar={(nombre, valores) => {
            if (nombre === "parcelId") setParcelaFormulario(String(valores.parcelId));
            return alCambiar(nombre, valores);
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
            {
              nombre: "plantingId",
              etiqueta: "Cultivo",
              tipo: "select",
              opciones: opcionesCultivos(parcelaFormulario),
            },
            {
              nombre: "diagnosisId",
              etiqueta: "Diagnóstico relacionado (define la prioridad)",
              tipo: "select",
              opciones: diagnosticos
                .filter((d) => String(d.parcelId) === parcelaFormulario)
                .map((d) => ({ valor: String(d.id), texto: d.problemDescription })),
            },
            { nombre: "objective", etiqueta: "Título u objetivo", tipo: "texto", requerido: true, placeholder: "Ej. Revisar humedad del suelo" },
            {
              nombre: "type",
              etiqueta: "Categoría",
              tipo: "select",
              opciones: ["Riego", "Nutrición", "Sanidad", "Monitoreo", "Seguimiento"].map((c) => ({ valor: c, texto: c })),
            },
            { nombre: "product", etiqueta: "Producto", tipo: "texto" },
            { nombre: "dose", etiqueta: "Dosis", tipo: "texto", placeholder: "Ej. 4 kg/ha" },
            { nombre: "timing", etiqueta: "Momento de aplicación", tipo: "texto" },
            { nombre: "applicationMethod", etiqueta: "Método de aplicación", tipo: "texto" },
            { nombre: "precautions", etiqueta: "Precauciones", tipo: "area" },
            { nombre: "expectedResult", etiqueta: "Resultado esperado", tipo: "area" },
          ]}
        />
      )}
    </div>
  );
}