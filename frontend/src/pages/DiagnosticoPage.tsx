import { useEffect, useMemo, useState, type FormEvent } from "react";
import { API_URL, apiFetch } from "../api";

// =====================================
// TIPOS QUE LLEGAN DEL BACKEND
// =====================================

type ProductorApi = { id: number; name: string };

type ParcelaApi = {
  id: number;
  name: string;
  producerId: number;
  producer?: ProductorApi | null;
};

type CultivoApi = {
  id: number;
  crop: string;
  variety?: string | null;
  parcelId: number;
};

type EvidenciaApi = {
  id: number;
  fileUrl: string;
  parcelId: number;
  createdAt: string;
};

type DiagnosticoApi = {
  id: number;
  problemDescription: string;
  possibleCauses?: string | null;
  differentialDiagnosis?: string | null;
  missingInformation?: string | null;
  confidence?: number | null;
  requiresVisit: boolean;
  requiresLabAnalysis: boolean;
  status: string;
  severity: string;
  createdAt: string;
  parcelId: number;
  plantingId?: number | null;
  parcel?: ParcelaApi | null;
  planting?: CultivoApi | null;
};

// =====================================
// TIPOS QUE USA LA PANTALLA
// =====================================

type Severidad = "Baja" | "Media" | "Alta";
type Estado = "Nuevo" | "En revisión" | "Atendido";

type Diagnostico = {
  id: number;
  parcelId: number;
  plantingId: number | null;
  parcela: string;
  productor: string;
  cultivo: string;
  problema: string;
  causas: string;
  informacionFaltante: string;
  requiereVisita: boolean;
  requiereLaboratorio: boolean;
  severidad: Severidad;
  confianza: number;
  fecha: string;
  estado: Estado;
};

type FormularioDiagnostico = {
  parcelId: string;
  plantingId: string;
  problema: string;
  causas: string;
  severidad: Severidad;
  confianza: string;
  requiereVisita: boolean;
  requiereLaboratorio: boolean;
};

// El backend guarda el estado en inglés; la pantalla lo muestra en español.
const estadoDesdeApi = (status: string): Estado => {
  if (status === "in_review") return "En revisión";
  if (status === "resolved") return "Atendido";
  return "Nuevo";
};

const estadoHaciaApi = (estado: Estado) => {
  if (estado === "En revisión") return "in_review";
  if (estado === "Atendido") return "resolved";
  return "pending";
};

const severidadValida = (valor: string): Severidad =>
  valor === "Alta" || valor === "Baja" ? valor : "Media";

const formatearFecha = (fecha: string) =>
  new Date(fecha).toLocaleString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const convertirDiagnostico = (d: DiagnosticoApi): Diagnostico => ({
  id: d.id,
  parcelId: d.parcelId,
  plantingId: d.plantingId ?? null,
  parcela: d.parcel?.name ?? `Parcela ${d.parcelId}`,
  productor: d.parcel?.producer?.name ?? "Sin productor",
  cultivo: d.planting
    ? `${d.planting.crop}${d.planting.variety ? ` (${d.planting.variety})` : ""}`
    : "Sin cultivo",
  problema: d.problemDescription,
  causas: d.possibleCauses ?? "",
  informacionFaltante: d.missingInformation ?? "",
  requiereVisita: d.requiresVisit,
  requiereLaboratorio: d.requiresLabAnalysis,
  severidad: severidadValida(d.severity),
  confianza: Math.round(d.confidence ?? 0),
  fecha: formatearFecha(d.createdAt),
  estado: estadoDesdeApi(d.status),
});

// Lee el mensaje de error que devuelve NestJS.
const leerError = async (respuesta: Response) => {
  try {
    const datos = await respuesta.json();
    if (Array.isArray(datos.message)) return datos.message.join(", ");
    return datos.message || `Error ${respuesta.status}`;
  } catch {
    return `Error ${respuesta.status}`;
  }
};

const formularioVacio: FormularioDiagnostico = {
  parcelId: "",
  plantingId: "",
  problema: "",
  causas: "",
  severidad: "Media",
  confianza: "",
  requiereVisita: false,
  requiereLaboratorio: false,
};

export default function DiagnosticoPage() {
  const [diagnosticos, setDiagnosticos] = useState<Diagnostico[]>([]);
  const [parcelas, setParcelas] = useState<ParcelaApi[]>([]);
  const [productores, setProductores] = useState<ProductorApi[]>([]);
  const [cultivos, setCultivos] = useState<CultivoApi[]>([]);
  const [evidencias, setEvidencias] = useState<EvidenciaApi[]>([]);

  const [idActivo, setIdActivo] = useState<number | null>(null);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const [filtro, setFiltro] = useState("Todos");
  const [modalEditar, setModalEditar] = useState(false);
  const [modalNuevo, setModalNuevo] = useState(false);

  const [formulario, setFormulario] =
    useState<FormularioDiagnostico>(formularioVacio);

  const [mensaje, setMensaje] = useState("");

  // =====================================
  // CARGAR DATOS DEL BACKEND
  // =====================================

  useEffect(() => {
    let cancelado = false;

    const cargar = async () => {
      try {
        const rutas = ["diagnoses", "parcels", "producers", "plantings", "evidences"];
        const respuestas = await Promise.all(rutas.map((ruta) => apiFetch(ruta)));

        const fallida = respuestas.find((r) => !r.ok);
        if (fallida) throw new Error(await leerError(fallida));

        const [d, pa, pr, cu, ev] = await Promise.all(
          respuestas.map((r) => r.json())
        );

        if (cancelado) return;

        const lista = (d as DiagnosticoApi[]).map(convertirDiagnostico);
        setDiagnosticos(lista);
        setParcelas(pa);
        setProductores(pr);
        setCultivos(cu);
        setEvidencias(ev);
        setIdActivo(lista[0]?.id ?? null);
      } catch (e) {
        if (!cancelado) {
          setError(
            e instanceof Error
              ? e.message
              : "No se pudieron cargar los diagnósticos."
          );
        }
      } finally {
        if (!cancelado) setCargando(false);
      }
    };

    void cargar();

    return () => {
      cancelado = true;
    };
  }, []);

  const diagnosticoActivo =
    diagnosticos.find((d) => d.id === idActivo) ?? null;

  const nombreProductor = (parcela?: ParcelaApi) =>
    productores.find((p) => p.id === parcela?.producerId)?.name ??
    "Sin productor";

  // Cultivos de la parcela elegida en el formulario
  const cultivosDeParcela = useMemo(
    () => cultivos.filter((c) => String(c.parcelId) === formulario.parcelId),
    [cultivos, formulario.parcelId]
  );

  // Fotografía más reciente de la parcela del diagnóstico activo
  const evidenciaActiva = useMemo(() => {
    if (!diagnosticoActivo) return null;

    return (
      evidencias
        .filter((e) => e.parcelId === diagnosticoActivo.parcelId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0] ?? null
    );
  }, [evidencias, diagnosticoActivo]);

  const urlImagen = (url: string) =>
    url.startsWith("/uploads/") ? `${API_URL}${url}` : url;

  const diagnosticosFiltrados =
    filtro === "Todos"
      ? diagnosticos
      : diagnosticos.filter(
          (diagnostico) => diagnostico.estado === filtro
        );

  const totalAltos = diagnosticos.filter(
    (d) => d.severidad === "Alta" && d.estado !== "Atendido"
  ).length;

  const totalRevision = diagnosticos.filter(
    (d) => d.estado === "En revisión"
  ).length;

  const confianzaPromedio =
    diagnosticos.length > 0
      ? Math.round(
          diagnosticos.reduce(
            (total, d) => total + d.confianza,
            0
          ) / diagnosticos.length
        )
      : 0;

  const colorSeveridad = (
    severidad: Diagnostico["severidad"]
  ) => {
    if (severidad === "Alta") {
      return "bg-red-400/10 text-red-300";
    }

    if (severidad === "Media") {
      return "bg-yellow-400/10 text-yellow-300";
    }

    return "bg-emerald-400/10 text-emerald-300";
  };

  // ABRIR FORMULARIO NUEVO
  const abrirNuevoDiagnostico = () => {
    setFormulario(formularioVacio);
    setMensaje("");
    setModalNuevo(true);
  };

  // ABRIR VENTANA DE EDICIÓN
  const abrirEdicion = () => {
    if (!diagnosticoActivo) return;

    setFormulario({
      parcelId: String(diagnosticoActivo.parcelId),
      plantingId: diagnosticoActivo.plantingId
        ? String(diagnosticoActivo.plantingId)
        : "",
      problema: diagnosticoActivo.problema,
      causas: diagnosticoActivo.causas,
      severidad: diagnosticoActivo.severidad,
      confianza: diagnosticoActivo.confianza
        ? String(diagnosticoActivo.confianza)
        : "",
      requiereVisita: diagnosticoActivo.requiereVisita,
      requiereLaboratorio: diagnosticoActivo.requiereLaboratorio,
    });

    setMensaje("");
    setModalEditar(true);
  };

  // ACTUALIZAR CAMPO DEL FORMULARIO
  const cambiarCampo = <K extends keyof FormularioDiagnostico>(
    campo: K,
    valor: FormularioDiagnostico[K]
  ) => {
    setFormulario((actual) => ({
      ...actual,
      [campo]: valor,
      // Si cambia la parcela, el cultivo elegido ya no aplica.
      ...(campo === "parcelId" ? { plantingId: "" } : {}),
    }));
  };

  // Datos del formulario en el formato del backend
  const cuerpoFormulario = () => {
    const confianza = Number(formulario.confianza);

    return {
      parcelId: Number(formulario.parcelId),
      plantingId: formulario.plantingId ? Number(formulario.plantingId) : null,
      problemDescription: formulario.problema.trim(),
      possibleCauses: formulario.causas.trim() || null,
      severity: formulario.severidad,
      confidence:
        formulario.confianza && Number.isFinite(confianza)
          ? Math.min(100, Math.max(0, confianza))
          : null,
      requiresVisit: formulario.requiereVisita,
      requiresLabAnalysis: formulario.requiereLaboratorio,
    };
  };

  const formularioValido = () => {
    if (!formulario.parcelId) {
      setMensaje("Selecciona la parcela.");
      return false;
    }

    if (!formulario.problema.trim()) {
      setMensaje("Describe el problema detectado.");
      return false;
    }

    return true;
  };

  // GUARDAR NUEVO DIAGNÓSTICO
  const guardarNuevo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formularioValido()) return;

    setGuardando(true);

    try {
      const respuesta = await apiFetch("diagnoses", {
        method: "POST",
        body: JSON.stringify(cuerpoFormulario()),
      });

      if (!respuesta.ok) throw new Error(await leerError(respuesta));

      const nuevo = convertirDiagnostico(await respuesta.json());

      setDiagnosticos((actuales) => [nuevo, ...actuales]);
      setIdActivo(nuevo.id);
      setFiltro("Todos");
      setModalNuevo(false);
      setMensaje("El diagnóstico se registró correctamente.");
    } catch (error) {
      setMensaje(
        error instanceof Error ? error.message : "No se pudo guardar."
      );
    } finally {
      setGuardando(false);
    }
  };

  // ACTUALIZAR EN EL BACKEND
  const actualizarDiagnostico = async (
    id: number,
    datos: Record<string, unknown>
  ) => {
    const respuesta = await apiFetch(`diagnoses/${id}`, {
      method: "PUT",
      body: JSON.stringify(datos),
    });

    if (!respuesta.ok) throw new Error(await leerError(respuesta));

    const actualizado = convertirDiagnostico(await respuesta.json());

    setDiagnosticos((actuales) =>
      actuales.map((d) => (d.id === actualizado.id ? actualizado : d))
    );

    return actualizado;
  };

  // GUARDAR CAMBIOS DE EDICIÓN
  const guardarEdicion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!diagnosticoActivo || !formularioValido()) return;

    setGuardando(true);

    try {
      await actualizarDiagnostico(diagnosticoActivo.id, cuerpoFormulario());
      setModalEditar(false);
      setMensaje("Los cambios del diagnóstico se guardaron correctamente.");
    } catch (error) {
      setMensaje(
        error instanceof Error ? error.message : "No se pudo guardar."
      );
    } finally {
      setGuardando(false);
    }
  };

  // ELIMINAR DIAGNÓSTICO
  const eliminarDiagnostico = async () => {
    if (!diagnosticoActivo) return;

    const confirmar = window.confirm(
      `¿Estás seguro de eliminar el diagnóstico "${diagnosticoActivo.problema}" de la parcela "${diagnosticoActivo.parcela}"?\n\nEsta acción no se puede deshacer.`
    );

    if (!confirmar) return;

    try {
      const respuesta = await apiFetch(`diagnoses/${diagnosticoActivo.id}`, {
        method: "DELETE",
      });

      if (!respuesta.ok) throw new Error(await leerError(respuesta));

      const restantes = diagnosticos.filter(
        (d) => d.id !== diagnosticoActivo.id
      );

      setDiagnosticos(restantes);
      setIdActivo(restantes[0]?.id ?? null);
      setFiltro("Todos");
      setMensaje("El diagnóstico fue eliminado correctamente.");
    } catch (error) {
      setMensaje(
        error instanceof Error ? error.message : "No se pudo eliminar."
      );
    }
  };

  // CAMBIAR ESTADO
  const cambiarEstado = async (estado: Estado) => {
    if (!diagnosticoActivo) return;

    try {
      await actualizarDiagnostico(diagnosticoActivo.id, {
        status: estadoHaciaApi(estado),
      });
      setMensaje(`Diagnóstico marcado como "${estado}".`);
    } catch (error) {
      setMensaje(
        error instanceof Error ? error.message : "No se pudo actualizar."
      );
    }
  };

  const marcarAtendido = () => cambiarEstado("Atendido");
  const marcarEnRevision = () => cambiarEstado("En revisión");

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">

      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Análisis agronómico
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            🔎 Diagnóstico
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Analiza problemas detectados en campo y consulta
            evidencias para apoyar la toma de decisiones
            agronómicas.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
          onClick={abrirNuevoDiagnostico}
        >
          + Nuevo diagnóstico
        </button>
      </div>

      {/* INDICADORES */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Diagnósticos
          </p>
          <p className="mt-2 text-3xl font-black">
            {diagnosticos.length}
          </p>
          <p className="mt-1 text-[9px] text-white/30">
            Registrados
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Alta prioridad
          </p>
          <p className="mt-2 text-3xl font-black text-red-300">
            {totalAltos}
          </p>
          <p className="mt-1 text-[9px] text-red-300">
            Revisión requerida
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            En revisión
          </p>
          <p className="mt-2 text-3xl font-black text-yellow-300">
            {totalRevision}
          </p>
          <p className="mt-1 text-[9px] text-yellow-300">
            Casos activos
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Confianza promedio
          </p>
          <p className="mt-2 text-3xl font-black text-emerald-300">
            {confianzaPromedio}%
          </p>
          <p className="mt-1 text-[9px] text-emerald-300">
            Evidencia disponible
          </p>
        </div>
      </div>

      {cargando && (
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs text-white/50">
          Cargando diagnósticos...
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-xs text-red-300">
          {error}
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[370px_minmax(0,1fr)]">

        {/* LISTA DE DIAGNÓSTICOS */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-black">
              Diagnósticos recientes
            </h2>
            <p className="mt-1 text-[10px] text-white/30">
              Selecciona un caso para consultar sus detalles
            </p>
          </div>

          <div className="border-b border-white/[0.05] p-3">
            <div className="flex gap-2 overflow-x-auto">
              {["Todos", "Nuevo", "En revisión", "Atendido"].map(
                (estado) => (
                  <button
                    key={estado}
                    type="button"
                    onClick={() => setFiltro(estado)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-black ${
                      filtro === estado
                        ? "bg-emerald-500 text-[#062118]"
                        : "bg-white/[0.04] text-white/35"
                    }`}
                  >
                    {estado}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto p-3">
            {diagnosticosFiltrados.map((diagnostico) => (
              <button
                key={diagnostico.id}
                type="button"
                onClick={() => {
                  setIdActivo(diagnostico.id);
                  setMensaje("");
                }}
                className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
                  diagnosticoActivo?.id === diagnostico.id
                    ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                    : "border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorSeveridad(
                      diagnostico.severidad
                    )}`}
                  >
                    ⚠
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-black">
                        {diagnostico.problema}
                      </p>

                      <span
                        className={`rounded-full px-2 py-1 text-[7px] font-black ${colorSeveridad(
                          diagnostico.severidad
                        )}`}
                      >
                        {diagnostico.severidad}
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/35">
                      {diagnostico.parcela} · {diagnostico.cultivo}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[8px] text-white/25">
                        {diagnostico.fecha}
                      </span>
                      <span className="text-[8px] font-black text-emerald-300">
                        {diagnostico.confianza}% confianza
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {diagnosticosFiltrados.length === 0 && (
              <p className="p-5 text-center text-xs text-white/40">
                No hay diagnósticos en esta categoría.
              </p>
            )}
          </div>
        </div>

        {/* DETALLE DEL DIAGNÓSTICO */}
        <div className="space-y-5">
          {diagnosticoActivo ? (
            <>
              <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
                <div className="border-b border-white/[0.07] bg-gradient-to-r from-emerald-900/30 to-transparent p-5">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                        Resultado del análisis
                      </p>

                      <h2 className="mt-2 text-2xl font-black">
                        {diagnosticoActivo.problema}
                      </h2>

                      <p className="mt-1 text-xs text-white/35">
                        {diagnosticoActivo.parcela} · {diagnosticoActivo.productor}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-[9px] font-black ${colorSeveridad(
                        diagnosticoActivo.severidad
                      )}`}
                    >
                      Prioridad {diagnosticoActivo.severidad}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Cultivo
                    </p>
                    <p className="mt-2 text-sm font-black">
                      {diagnosticoActivo.cultivo}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Confianza
                    </p>
                    <p className="mt-2 text-sm font-black text-emerald-300">
                      {diagnosticoActivo.confianza}%
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Estado
                    </p>
                    <p className="mt-2 text-sm font-black">
                      {diagnosticoActivo.estado}
                    </p>
                  </div>
                </div>
              </div>

              {/* EVIDENCIA VISUAL E INDICADORES */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
                  <div className="border-b border-white/[0.07] px-5 py-4">
                    <h3 className="font-black">Evidencia visual</h3>
                    <p className="mt-1 text-[10px] text-white/30">
                      Imagen de referencia de la parcela
                    </p>
                  </div>

                  {evidenciaActiva ? (
                    <a
                      href={urlImagen(evidenciaActiva.fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="relative m-4 block h-64 overflow-hidden rounded-2xl bg-black/30"
                    >
                      <img
                        src={urlImagen(evidenciaActiva.fileUrl)}
                        alt={`Evidencia de ${diagnosticoActivo.parcela}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-3 right-3 rounded-lg bg-black/50 px-2 py-1 text-[8px] font-bold text-white/80">
                        Campo · {formatearFecha(evidenciaActiva.createdAt)}
                      </span>
                    </a>
                  ) : (
                    <div className="relative m-4 flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#315c34] via-[#58763b] to-[#203f2a]">
                      <div className="relative px-6 text-center">
                        <div className="text-5xl">📷</div>
                        <p className="mt-3 text-xs font-black">
                          Sin fotografías de esta parcela
                        </p>
                        <p className="mt-1 text-[9px] text-white/60">
                          Sube evidencias desde la pantalla Monitoreo.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
                  <h3 className="font-black">
                    Detalles del caso
                  </h3>
                  <p className="mt-1 text-[10px] text-white/30">
                    Información registrada por el agrónomo
                  </p>

                  <div className="mt-5 space-y-3 text-xs">
                    {[
                      ["Productor", diagnosticoActivo.productor],
                      ["Registrado", diagnosticoActivo.fecha],
                      ["Requiere visita", diagnosticoActivo.requiereVisita ? "Sí" : "No"],
                      ["Requiere laboratorio", diagnosticoActivo.requiereLaboratorio ? "Sí" : "No"],
                    ].map(([nombre, valor]) => (
                      <div
                        key={nombre}
                        className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2"
                      >
                        <span className="text-[10px] text-white/40">{nombre}</span>
                        <span className="font-black">{valor}</span>
                      </div>
                    ))}

                    {diagnosticoActivo.informacionFaltante && (
                      <p className="rounded-xl border border-yellow-400/10 bg-yellow-500/[0.05] p-3 text-[10px] text-yellow-200/80">
                        Falta: {diagnosticoActivo.informacionFaltante}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* INTERPRETACIÓN */}
              <div className="rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
                    ✦
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                      Análisis agronómico
                    </p>

                    <h3 className="mt-1 text-base font-black">
                      Causas probables
                    </h3>

                    <p className="mt-2 max-w-3xl text-xs leading-5 text-white/40">
                      {diagnosticoActivo.causas ||
                        "Aún no se registran causas probables. Edita el diagnóstico para agregarlas."}
                    </p>
                  </div>
                </div>
              </div>

              {/* ACCIONES */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={marcarAtendido}
                  className="rounded-2xl bg-emerald-500 px-4 py-4 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400"
                >
                  ✓ Marcar como atendido
                </button>

                <button
                  type="button"
                  onClick={abrirEdicion}
                  className="rounded-2xl border border-blue-400/20 bg-blue-500/10 px-4 py-4 text-[10px] font-black text-blue-300 transition hover:bg-blue-500/20"
                >
                  ✎ Editar diagnóstico
                </button>

                <button
                  type="button"
                  onClick={marcarEnRevision}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-4 text-[10px] font-black text-white/60 transition hover:bg-white/[0.07] hover:text-white"
                >
                  ⏳ Marcar en revisión
                </button>

                <button
                  type="button"
                  onClick={eliminarDiagnostico}
                  className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-4 text-[10px] font-black text-red-300 transition hover:bg-red-500/20"
                >
                  🗑 Eliminar diagnóstico
                </button>
              </div>
            </>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.035] p-8 text-center">
              <span className="text-5xl">🔎</span>
              <h2 className="mt-4 text-lg font-black">
                No hay diagnósticos registrados
              </h2>
              <p className="mt-2 text-xs text-white/40">
                No existen diagnósticos para mostrar.
              </p>
            </div>
          )}

          {mensaje && (
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              {mensaje}
            </div>
          )}
        </div>
      </div>

      {/* MODAL PARA NUEVO DIAGNÓSTICO */}
      {modalNuevo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#0b241c] shadow-2xl">

            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-emerald-300">
                  Registro agronómico
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Nuevo diagnóstico
                </h2>

                <p className="mt-1 text-xs text-white/40">
                  Completa la información del problema detectado.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalNuevo(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={guardarNuevo}
              className="space-y-5 p-6"
            >
              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Parcela
                </span>

                <select
                  value={formulario.parcelId}
                  onChange={(e) => cambiarCampo("parcelId", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                >
                  <option value="">Selecciona una parcela</option>
                  {parcelas.map((parcela) => (
                    <option key={parcela.id} value={parcela.id}>
                      {parcela.name} · {nombreProductor(parcela)}
                    </option>
                  ))}
                </select>

                {parcelas.length === 0 && (
                  <span className="block text-[10px] text-yellow-300">
                    Primero registra una parcela en la pantalla Parcelas.
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Cultivo (opcional)
                </span>

                <select
                  value={formulario.plantingId}
                  onChange={(e) => cambiarCampo("plantingId", e.target.value)}
                  disabled={!formulario.parcelId}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400 disabled:opacity-50"
                >
                  <option value="">Sin cultivo específico</option>
                  {cultivosDeParcela.map((cultivo) => (
                    <option key={cultivo.id} value={cultivo.id}>
                      {cultivo.crop}
                      {cultivo.variety ? ` (${cultivo.variety})` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Problema detectado
                </span>

                <textarea
                  rows={3}
                  placeholder="Describe el problema observado en el cultivo..."
                  value={formulario.problema}
                  onChange={(e) => cambiarCampo("problema", e.target.value)}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Prioridad del diagnóstico
                </span>

                <select
                  value={formulario.severidad}
                  onChange={(e) => cambiarCampo("severidad", severidadValida(e.target.value))}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                >
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Causas probables (opcional)
                </span>

                <textarea
                  rows={2}
                  placeholder="Ej. Riego insuficiente, plaga, falta de nitrógeno..."
                  value={formulario.causas}
                  onChange={(e) => cambiarCampo("causas", e.target.value)}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Confianza del diagnóstico (%)
                </span>

                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder="Ej. 80"
                  value={formulario.confianza}
                  onChange={(e) => cambiarCampo("confianza", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <div className="flex flex-wrap gap-5 text-xs text-white/70">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formulario.requiereVisita}
                    onChange={(e) => cambiarCampo("requiereVisita", e.target.checked)}
                  />
                  Requiere visita a campo
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formulario.requiereLaboratorio}
                    onChange={(e) => cambiarCampo("requiereLaboratorio", e.target.checked)}
                  />
                  Requiere análisis de laboratorio
                </label>
              </div>


              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalNuevo(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 transition hover:bg-white/5"
                >
                  Cerrar formulario
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-emerald-500 px-6 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400"
                >
                  {guardando ? "Guardando..." : "Guardar diagnóstico"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PARA EDITAR */}
      {modalEditar && diagnosticoActivo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-blue-400/20 bg-[#0b241c] shadow-2xl">

            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-blue-300">
                  Administración de diagnóstico
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Editar diagnóstico
                </h2>

                <p className="mt-1 text-xs text-white/40">
                  Corrige la información que necesites.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalEditar(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
              >
                ✕
              </button>
            </div>

            <form onSubmit={guardarEdicion} className="space-y-5 p-6">

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Parcela
                </span>

                <select
                  value={formulario.parcelId}
                  onChange={(e) => cambiarCampo("parcelId", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
                >
                  <option value="">Selecciona una parcela</option>
                  {parcelas.map((parcela) => (
                    <option key={parcela.id} value={parcela.id}>
                      {parcela.name} · {nombreProductor(parcela)}
                    </option>
                  ))}
                </select>

                {parcelas.length === 0 && (
                  <span className="block text-[10px] text-yellow-300">
                    Primero registra una parcela en la pantalla Parcelas.
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Cultivo (opcional)
                </span>

                <select
                  value={formulario.plantingId}
                  onChange={(e) => cambiarCampo("plantingId", e.target.value)}
                  disabled={!formulario.parcelId}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-blue-400 disabled:opacity-50"
                >
                  <option value="">Sin cultivo específico</option>
                  {cultivosDeParcela.map((cultivo) => (
                    <option key={cultivo.id} value={cultivo.id}>
                      {cultivo.crop}
                      {cultivo.variety ? ` (${cultivo.variety})` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Problema detectado
                </span>

                <input
                  value={formulario.problema}
                  onChange={(e) => cambiarCampo("problema", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Prioridad
                </span>

                <select
                  value={formulario.severidad}
                  onChange={(e) => cambiarCampo("severidad", severidadValida(e.target.value))}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
                >
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Causas probables (opcional)
                </span>

                <textarea
                  rows={2}
                  placeholder="Ej. Riego insuficiente, plaga, falta de nitrógeno..."
                  value={formulario.causas}
                  onChange={(e) => cambiarCampo("causas", e.target.value)}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Confianza del diagnóstico (%)
                </span>

                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder="Ej. 80"
                  value={formulario.confianza}
                  onChange={(e) => cambiarCampo("confianza", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <div className="flex flex-wrap gap-5 text-xs text-white/70">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formulario.requiereVisita}
                    onChange={(e) => cambiarCampo("requiereVisita", e.target.checked)}
                  />
                  Requiere visita a campo
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formulario.requiereLaboratorio}
                    onChange={(e) => cambiarCampo("requiereLaboratorio", e.target.checked)}
                  />
                  Requiere análisis de laboratorio
                </label>
              </div>


              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalEditar(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 transition hover:bg-white/5"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-blue-500 px-6 py-3 text-xs font-black text-white transition hover:bg-blue-400"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}