import { API_URL, apiFetch } from "../api";

import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

type Productor = {
  id: number;
  name: string;
};

type Parcela = {
  id: number;
  name: string;
  area?: number | null;
  location?: string | null;
  producerId: number;
};

type Evidencia = {
  id: number;
  mediaType: string;
  fileUrl: string;
  description?: string | null;
  capturedAt?: string | null;
  createdAt: string;
  parcelId: number;
};


const fechaActual = () => new Date().toISOString().split("T")[0];

const formatearFecha = (fecha?: string | null) => {
  if (!fecha) return "Sin fecha";

  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) return "Sin fecha";

  return valor.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Obtener dirección de imágenes almacenadas en el backend.
const obtenerUrlImagen = (url: string) => {
  if (url.startsWith("/uploads/")) {
    return `${API_URL}${url}`;
  }

  return url;
};

const obtenerDatos = async <T,>(ruta: string): Promise<T> => {
  const respuesta = await apiFetch(`/${ruta}`);

  if (!respuesta.ok) {
    throw new Error(`Error al consultar ${ruta}: ${respuesta.status}`);
  }

  return respuesta.json();
};

export default function MonitoreoPage() {
  const [parcelas, setParcelas] = useState<Parcela[]>([]);
  const [productores, setProductores] = useState<Productor[]>([]);
  const [evidencias, setEvidencias] = useState<Evidencia[]>([]);

  const [parcelaActiva, setParcelaActiva] = useState<number | null>(null);
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [reemplazandoId, setReemplazandoId] = useState<number | null>(null);

  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);

  // Control de imágenes que no se pudieron cargar.
  const [imagenesFallidas, setImagenesFallidas] = useState<number[]>([]);

  // Datos del formulario.
  const [archivo, setArchivo] = useState<File | null>(null);
  const [vistaPrevia, setVistaPrevia] = useState("");
  const [description, setDescription] = useState("");
  const [capturedAt, setCapturedAt] = useState(fechaActual());
  const [parcelId, setParcelId] = useState("");

  // =========================
  // CARGAR INFORMACIÓN
  // =========================

  const cargarInformacion = async () => {
    setCargando(true);
    setError("");

    try {
      const [parcelasData, productoresData, evidenciasData] =
        await Promise.all([
          obtenerDatos<Parcela[]>("parcels"),
          obtenerDatos<Productor[]>("producers"),
          obtenerDatos<Evidencia[]>("evidences"),
        ]);

      setParcelas(parcelasData);
      setProductores(productoresData);
      setEvidencias(evidenciasData);

      setParcelaActiva((actual) => {
        if (
          actual !== null &&
          parcelasData.some((parcela) => parcela.id === actual)
        ) {
          return actual;
        }

        return parcelasData[0]?.id ?? null;
      });

      setParcelId((actual) => {
        if (
          actual &&
          parcelasData.some((parcela) => String(parcela.id) === actual)
        ) {
          return actual;
        }

        return parcelasData[0] ? String(parcelasData[0].id) : "";
      });
    } catch (err) {
      console.error(err);

      setError(
        "No fue posible cargar la información. Verifica que el backend esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarInformacion();
  }, []);

  // Liberar la vista previa temporal.
  useEffect(() => {
    return () => {
      if (vistaPrevia) {
        URL.revokeObjectURL(vistaPrevia);
      }
    };
  }, [vistaPrevia]);

  // =========================
  // INFORMACIÓN DE PARCELAS
  // =========================

  const parcelaSeleccionada = parcelas.find(
    (parcela) => parcela.id === parcelaActiva
  );

  const obtenerProductor = (id: number) => {
    const parcela = parcelas.find((item) => item.id === id);

    return (
      productores.find((productor) => productor.id === parcela?.producerId)
        ?.name || "Productor no identificado"
    );
  };

  const evidenciasParcela = (id: number) =>
    evidencias.filter((evidencia) => evidencia.parcelId === id);

  const totalFotografias = evidencias.filter(
    (evidencia) => evidencia.mediaType.toLowerCase() === "image"
  ).length;

  const parcelasConEvidencia = new Set(
    evidencias.map((evidencia) => evidencia.parcelId)
  ).size;

  const parcelasSinEvidencia = Math.max(
    0,
    parcelas.length - parcelasConEvidencia
  );

  const parcelasFiltradas = useMemo(() => {
    return parcelas.filter((parcela) => {
      const productor =
        productores.find((item) => item.id === parcela.producerId)?.name ||
        "";

      const texto = `${parcela.name} ${productor}`.toLowerCase();

      const coincideBusqueda = texto.includes(busqueda.toLowerCase());

      const cantidad = evidencias.filter(
        (evidencia) => evidencia.parcelId === parcela.id
      ).length;

      const coincideFiltro =
        filtro === "Todas" ||
        (filtro === "Con evidencias" && cantidad > 0) ||
        (filtro === "Sin evidencias" && cantidad === 0);

      return coincideBusqueda && coincideFiltro;
    });
  }, [parcelas, productores, evidencias, busqueda, filtro]);

  const ultimaActualizacion = new Date().toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // =========================
  // SELECCIONAR FOTOGRAFÍA
  // =========================

  const seleccionarFotografia = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!tiposPermitidos.includes(file.type)) {
      setError("Selecciona una imagen JPG, PNG o WEBP.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("La fotografía no debe superar los 10 MB.");
      event.target.value = "";
      return;
    }

    if (vistaPrevia) {
      URL.revokeObjectURL(vistaPrevia);
    }

    setArchivo(file);
    setVistaPrevia(URL.createObjectURL(file));
    setError("");
  };

  // =========================
  // LIMPIAR FORMULARIO
  // =========================

  const limpiarFormulario = () => {
    if (vistaPrevia) {
      URL.revokeObjectURL(vistaPrevia);
    }

    setArchivo(null);
    setVistaPrevia("");
    setDescription("");
    setCapturedAt(fechaActual());
  };

  // =========================
  // REGISTRAR EVIDENCIA
  // =========================

  const registrarEvidencia = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setMensaje("");

    if (!parcelId) {
      setError("Selecciona una parcela.");
      return;
    }

    if (!archivo) {
      setError("Selecciona una fotografía desde tu dispositivo.");
      return;
    }

    setGuardando(true);

    try {
      const datos = new FormData();

      datos.append("file", archivo);
      datos.append("parcelId", parcelId);
      datos.append("description", description.trim());
      datos.append("capturedAt", capturedAt);

      const respuesta = await apiFetch(`/evidences/upload`, {
        method: "POST",
        body: datos,
      });

      if (!respuesta.ok) {
        const detalle = await respuesta.text();
        throw new Error(detalle || `Error ${respuesta.status}`);
      }

      limpiarFormulario();
      setModalAbierto(false);
      setMensaje("La fotografía se guardó correctamente.");

      await cargarInformacion();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? `No se pudo guardar la fotografía: ${err.message}`
          : "No se pudo guardar la fotografía."
      );
    } finally {
      setGuardando(false);
    }
  };

  // =========================
  // REEMPLAZAR FOTOGRAFÍA
  // =========================

  const reemplazarFotografia = async (
    evidenciaId: number,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const archivoNuevo = event.target.files?.[0];

    if (!archivoNuevo) return;

    // Permitir volver a seleccionar el mismo archivo.
    event.target.value = "";

    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!tiposPermitidos.includes(archivoNuevo.type)) {
      setError("Selecciona una imagen JPG, PNG o WEBP.");
      return;
    }

    if (archivoNuevo.size > 10 * 1024 * 1024) {
      setError("La fotografía no debe superar los 10 MB.");
      return;
    }

    setError("");
    setMensaje("");
    setReemplazandoId(evidenciaId);

    try {
      const datos = new FormData();
      datos.append("file", archivoNuevo);

      const respuesta = await apiFetch(
        `/evidences/${evidenciaId}/replace`,
        {
          method: "PUT",
          body: datos,
        }
      );

      if (!respuesta.ok) {
        const detalle = await respuesta.text();
        throw new Error(detalle || `Error ${respuesta.status}`);
      }

      // Quitar el indicador de error de la imagen reemplazada.
      setImagenesFallidas((actuales) =>
        actuales.filter((id) => id !== evidenciaId)
      );

      setMensaje("La fotografía se reemplazó correctamente.");

      await cargarInformacion();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? `No se pudo reemplazar la fotografía: ${err.message}`
          : "No se pudo reemplazar la fotografía."
      );
    } finally {
      setReemplazandoId(null);
    }
  };

  // =========================
  // ABRIR MODAL
  // =========================

  const abrirModal = (id?: number) => {
    setError("");
    setMensaje("");

    if (id !== undefined) {
      setParcelId(String(id));
    } else if (parcelaActiva !== null) {
      setParcelId(String(parcelaActiva));
    }

    setModalAbierto(true);
  };

  // =========================
  // INTERFAZ
  // =========================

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
            Consulta tus parcelas y registra fotografías, videos y
            observaciones de campo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-black text-white/50">
              Actualizado: {ultimaActualizacion}
            </span>
          </div>

          <button
            onClick={() => void cargarInformacion()}
            disabled={cargando}
            className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-[10px] font-black text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-50"
          >
            ↻ Actualizar
          </button>

          <button
            onClick={() => abrirModal()}
            disabled={parcelas.length === 0}
            className="rounded-xl bg-emerald-500 px-4 py-3 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400 disabled:opacity-40"
          >
            + Registrar evidencia
          </button>
        </div>
      </div>

      {/* MENSAJES */}

      {error && (
        <div className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-xs text-red-300">
          {error}
        </div>
      )}

      {mensaje && (
        <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-xs text-emerald-300">
          {mensaje}
        </div>
      )}

      {/* INDICADORES */}

      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Parcelas registradas
          </p>
          <p className="mt-2 text-3xl font-black text-emerald-300">
            {cargando ? "—" : parcelas.length}
          </p>
          <p className="mt-1 text-[9px] text-white/30">
            Unidades agrícolas
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Evidencias registradas
          </p>
          <p className="mt-2 text-3xl font-black">
            {cargando ? "—" : evidencias.length}
          </p>
          <p className="mt-1 text-[9px] text-white/30">
            Fotografías y archivos
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Fotografías
          </p>
          <p className="mt-2 text-3xl font-black text-blue-300">
            {cargando ? "—" : totalFotografias}
          </p>
          <p className="mt-1 text-[9px] text-white/30">
            Imágenes registradas
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Parcelas sin evidencias
          </p>
          <p className="mt-2 text-3xl font-black text-yellow-300">
            {cargando ? "—" : parcelasSinEvidencia}
          </p>
          <p className="mt-1 text-[9px] text-yellow-300">
            Pendientes de monitoreo
          </p>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">

        {/* VISTA DE PARCELAS */}

        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a2b20]">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-black">Vista de parcelas</h2>
              <p className="mt-1 text-[10px] text-white/30">
                Selecciona una parcela para consultar sus evidencias
              </p>
            </div>

            <span className="rounded-lg bg-white/[0.05] px-3 py-2 text-[9px] font-black text-emerald-300">
              {parcelas.length} parcelas
            </span>
          </div>

          <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-[#123d2c] via-[#1b5135] to-[#0b2b20] p-6">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute left-[5%] top-[8%] h-[120px] w-[30%] rotate-6 rounded-[40%] border-2 border-emerald-200/30" />
              <div className="absolute left-[40%] top-[18%] h-[150px] w-[38%] -rotate-12 rounded-[40%] border-2 border-emerald-200/30" />
              <div className="absolute left-[18%] top-[50%] h-[130px] w-[35%] rotate-12 rounded-[40%] border-2 border-emerald-200/30" />
              <div className="absolute right-[4%] bottom-[8%] h-[150px] w-[34%] -rotate-6 rounded-[40%] border-2 border-emerald-200/30" />
            </div>

            {cargando ? (
              <div className="relative flex min-h-[350px] items-center justify-center text-sm text-white/40">
                Cargando parcelas...
              </div>
            ) : parcelas.length === 0 ? (
              <div className="relative flex min-h-[350px] flex-col items-center justify-center text-center">
                <span className="text-4xl">🌱</span>
                <p className="mt-3 text-sm font-black">
                  No hay parcelas registradas
                </p>
                <p className="mt-1 text-xs text-white/40">
                  Primero registra una parcela.
                </p>
              </div>
            ) : (
              <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3">
                {parcelas.map((parcela) => {
                  const cantidad = evidenciasParcela(parcela.id).length;
                  const activa = parcelaActiva === parcela.id;

                  return (
                    <button
                      key={parcela.id}
                      onClick={() => setParcelaActiva(parcela.id)}
                      className={`group flex min-h-[130px] flex-col items-center justify-center rounded-2xl border p-4 text-center transition hover:scale-[1.03] ${
                        activa
                          ? "border-emerald-300 bg-emerald-500/20 shadow-xl shadow-emerald-950/30"
                          : "border-white/10 bg-[#062118]/65 hover:border-emerald-300/30"
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl ${
                          cantidad > 0
                            ? "border-emerald-300 bg-emerald-500/20"
                            : "border-yellow-300 bg-yellow-500/10"
                        }`}
                      >
                        🌱
                      </span>

                      <span className="mt-3 max-w-full truncate text-xs font-black">
                        {parcela.name}
                      </span>

                      <span className="mt-1 text-[9px] text-white/40">
                        {cantidad} evidencias
                      </span>

                      <span
                        className={`mt-2 text-[8px] font-black ${
                          cantidad > 0
                            ? "text-emerald-300"
                            : "text-yellow-300"
                        }`}
                      >
                        {cantidad > 0 ? "CON REGISTROS" : "SIN REGISTROS"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-[#062118]/90 p-3 backdrop-blur">
              <p className="text-[8px] font-black uppercase tracking-wider text-white/40">
                Estado de monitoreo
              </p>
              <div className="mt-2 flex flex-wrap gap-3 text-[8px] text-white/50">
                <span>
                  <span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Con evidencias
                </span>
                <span>
                  <span className="mr-1 inline-block h-2 w-2 rounded-full bg-yellow-400" />
                  Sin evidencias
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* LISTADO DE PARCELAS */}

        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-black">Estado de parcelas</h2>
            <p className="mt-1 text-[10px] text-white/30">
              Información de tus registros
            </p>
          </div>

          <div className="border-b border-white/[0.07] p-4">
            <input
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Buscar parcela o productor..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
            />

            <select
              value={filtro}
              onChange={(event) => setFiltro(event.target.value)}
              className="mt-3 w-full rounded-xl border border-white/10 bg-[#0a2b20] px-3 py-3 text-xs text-white outline-none"
            >
              <option value="Todas">Todas las parcelas</option>
              <option value="Con evidencias">Con evidencias</option>
              <option value="Sin evidencias">Sin evidencias</option>
            </select>
          </div>

          <div className="max-h-[390px] overflow-y-auto p-3">
            {parcelasFiltradas.map((parcela) => {
              const cantidad = evidenciasParcela(parcela.id).length;

              return (
                <button
                  key={parcela.id}
                  onClick={() => setParcelaActiva(parcela.id)}
                  className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
                    parcelaActiva === parcela.id
                      ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                      : "border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10">
                      🌱
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-black">
                          {parcela.name}
                        </p>
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            cantidad > 0 ? "bg-emerald-400" : "bg-yellow-400"
                          }`}
                        />
                      </div>

                      <p className="mt-1 truncate text-[9px] text-white/30">
                        {obtenerProductor(parcela.id)}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[9px] text-white/30">
                          Evidencias
                        </span>
                        <span className="text-[10px] font-black text-emerald-300">
                          {cantidad}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {!cargando && parcelasFiltradas.length === 0 && (
              <p className="p-5 text-center text-xs text-white/30">
                No se encontraron parcelas.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* HISTORIAL DE CAMPO */}

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
                Historial de campo
              </p>

              <h2 className="mt-1 text-lg font-black">
                {parcelaSeleccionada?.name || "Selecciona una parcela"}
              </h2>

              {parcelaSeleccionada && (
                <p className="mt-1 text-[10px] text-white/35">
                  {obtenerProductor(parcelaSeleccionada.id)}
                  {parcelaSeleccionada.area != null &&
                    ` · ${parcelaSeleccionada.area} hectáreas`}
                </p>
              )}
            </div>

            <button
              onClick={() => abrirModal(parcelaSeleccionada?.id)}
              disabled={!parcelaSeleccionada}
              className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-[9px] font-black text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-40"
            >
              + Agregar evidencia
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {parcelaSeleccionada &&
              evidenciasParcela(parcelaSeleccionada.id).map((evidencia) => (
                <div
                  key={evidencia.id}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a2b20]"
                >
                  {/* IMAGEN O ARCHIVO */}

                  {evidencia.mediaType.toLowerCase() === "image" ? (
                    imagenesFallidas.includes(evidencia.id) ? (
                      <div className="flex h-36 flex-col items-center justify-center gap-2 bg-white/[0.03]">
                        <span className="text-3xl">🖼️</span>
                        <span className="text-[10px] font-black text-yellow-300">
                          Imagen no disponible
                        </span>
                        <span className="text-[9px] text-white/30">
                          Puedes reemplazarla
                        </span>
                      </div>
                    ) : (
                      <a
                        href={obtenerUrlImagen(evidencia.fileUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="block"
                      >
                        <img
                          src={obtenerUrlImagen(evidencia.fileUrl)}
                          alt={evidencia.description || "Evidencia de campo"}
                          className="h-36 w-full object-cover"
                          onError={() => {
                            setImagenesFallidas((actuales) =>
                              actuales.includes(evidencia.id)
                                ? actuales
                                : [...actuales, evidencia.id]
                            );
                          }}
                        />
                      </a>
                    )
                  ) : (
                    <a
                      href={obtenerUrlImagen(evidencia.fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-36 flex-col items-center justify-center gap-2 bg-white/[0.025] text-3xl"
                    >
                      📄
                      <span className="text-[9px] font-black text-emerald-300">
                        Abrir archivo
                      </span>
                    </a>
                  )}

                  {/* INFORMACIÓN DE EVIDENCIA */}

                  <div className="p-4">
                    <p className="text-[9px] font-black uppercase text-emerald-300/70">
                      {evidencia.mediaType.toLowerCase() === "image"
                        ? "Fotografía"
                        : evidencia.mediaType}
                    </p>

                    <p className="mt-2 text-xs text-white/70">
                      {evidencia.description || "Sin descripción"}
                    </p>

                    <p className="mt-3 text-[9px] text-white/30">
                      {formatearFecha(
                        evidencia.capturedAt || evidencia.createdAt
                      )}
                    </p>

                    <a
                      href={obtenerUrlImagen(evidencia.fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-[9px] font-black text-emerald-300 hover:text-emerald-200"
                    >
                      Abrir evidencia ↗
                    </a>

                    {/* BOTÓN PARA REEMPLAZAR */}

                    {evidencia.mediaType.toLowerCase() === "image" && (
                      <label
                        className={`mt-3 flex cursor-pointer items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-[9px] font-black text-emerald-300 transition hover:bg-emerald-500/20 ${
                          reemplazandoId === evidencia.id
                            ? "pointer-events-none opacity-50"
                            : ""
                        }`}
                      >
                        {reemplazandoId === evidencia.id
                          ? "Reemplazando fotografía..."
                          : "↻ Cambiar fotografía"}

                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          disabled={reemplazandoId !== null}
                          onChange={(event) =>
                            void reemplazarFotografia(evidencia.id, event)
                          }
                        />
                      </label>
                    )}
                  </div>
                </div>
              ))}
          </div>

          {parcelaSeleccionada &&
            evidenciasParcela(parcelaSeleccionada.id).length === 0 && (
              <div className="mt-5 rounded-2xl border border-dashed border-white/10 p-8 text-center">
                <span className="text-3xl">📷</span>
                <p className="mt-3 text-sm font-black">
                  Todavía no hay evidencias
                </p>
                <p className="mt-1 text-xs text-white/35">
                  Registra una fotografía u observación para esta parcela.
                </p>
              </div>
            )}

          {!parcelaSeleccionada && (
            <p className="mt-5 rounded-2xl border border-dashed border-white/10 p-8 text-center text-xs text-white/35">
              Selecciona una parcela para consultar su historial.
            </p>
          )}
        </div>

        {/* RESUMEN */}

        <div className="flex flex-col gap-4">
          <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
              Seguimiento
            </p>
            <p className="mt-2 text-xl font-black">
              {parcelasConEvidencia} de {parcelas.length}
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              Parcelas con al menos una evidencia registrada.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-400/10 bg-blue-500/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-wider text-blue-300/50">
              Evidencias
            </p>
            <p className="mt-2 text-xl font-black">
              {evidencias.length}
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              Registros almacenados en la base de datos.
            </p>
          </div>

          <div className="rounded-3xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-wider text-yellow-300/50">
              Indicadores satelitales
            </p>
            <p className="mt-2 text-xl font-black">
              Pendientes
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              NDVI, NDMI y humedad requieren datos de sensores o fuentes
              satelitales. No se muestran mediciones simuladas.
            </p>
          </div>
        </div>
      </div>

      {/* MODAL DE REGISTRO */}

      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#0a2119] p-6 shadow-2xl">

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
                  Monitoreo de campo
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Registrar evidencia
                </h2>

                <p className="mt-1 text-xs text-white/35">
                  Selecciona una fotografía desde tu dispositivo.
                </p>
              </div>

              <button
                onClick={() => {
                  limpiarFormulario();
                  setModalAbierto(false);
                  setError("");
                }}
                className="rounded-lg bg-white/[0.05] px-3 py-2 text-sm text-white/60 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={registrarEvidencia} className="mt-6 space-y-4">

              {/* PARCELA */}

              <div>
                <label className="mb-2 block text-[10px] font-black text-white/50">
                  Parcela *
                </label>

                <select
                  required
                  value={parcelId}
                  onChange={(event) => setParcelId(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-xs text-white outline-none focus:border-emerald-400/40"
                >
                  <option value="">Selecciona una parcela</option>

                  {parcelas.map((parcela) => (
                    <option key={parcela.id} value={parcela.id}>
                      {parcela.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* SELECCIONAR FOTOGRAFÍA */}

              <div>
                <label className="mb-2 block text-[10px] font-black text-white/50">
                  Fotografía *
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-emerald-400/30 bg-emerald-500/[0.04] p-5 text-center transition hover:bg-emerald-500/10">
                  <span className="text-3xl">📷</span>

                  <span className="mt-2 text-xs font-black text-emerald-300">
                    Elegir fotografía del dispositivo
                  </span>

                  <span className="mt-1 text-[9px] text-white/35">
                    JPG, PNG o WEBP · Máximo 10 MB
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={seleccionarFotografia}
                    className="hidden"
                  />
                </label>

                {/* VISTA PREVIA */}

                {vistaPrevia && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={vistaPrevia}
                      alt="Vista previa de la fotografía"
                      className="h-48 w-full object-cover"
                    />

                    <div className="flex items-center justify-between gap-2 p-3">
                      <p className="min-w-0 truncate text-[10px] text-emerald-300">
                        {archivo?.name}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          limpiarFormulario();
                        }}
                        className="shrink-0 text-[9px] font-black text-red-300 hover:text-red-200"
                      >
                        Quitar imagen
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* FECHA */}

              <div>
                <label className="mb-2 block text-[10px] font-black text-white/50">
                  Fecha de captura
                </label>

                <input
                  type="date"
                  value={capturedAt}
                  onChange={(event) => setCapturedAt(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-xs text-white outline-none focus:border-emerald-400/40"
                />
              </div>

              {/* DESCRIPCIÓN */}

              <div>
                <label className="mb-2 block text-[10px] font-black text-white/50">
                  Descripción u observaciones
                </label>

                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  placeholder="Describe lo observado en la parcela..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-xs text-white outline-none placeholder:text-white/20 focus:border-emerald-400/40"
                />
              </div>

              {/* BOTONES */}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    limpiarFormulario();
                    setModalAbierto(false);
                    setError("");
                  }}
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[10px] font-black text-white/60 hover:bg-white/[0.08]"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando || !archivo}
                  className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400 disabled:opacity-50"
                >
                  {guardando ? "Guardando..." : "Guardar fotografía"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
