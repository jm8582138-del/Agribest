import { apiFetch } from "../api";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type CultivoAPI = {
  id: number;
  crop: string;
  variety?: string | null;
  plantingDate?: string | null;
  phenologicalStage?: string | null;
  createdAt?: string;
  parcelId: number;
};

type ParcelaAPI = {
  id: number;
  name: string;
  area?: number | null;
  producerId: number;
};

type CultivoAgrupado = {
  nombre: string;
  parcelas: number;
  hectareas: number;
  variedades: string[];
  etapas: string[];
  registros: CultivoAPI[];
};

function obtenerIcono(nombre: string) {
  const cultivo = nombre.toLowerCase();

  if (cultivo.includes("maíz") || cultivo.includes("maiz")) return "🌽";
  if (cultivo.includes("frijol") || cultivo.includes("judía")) return "🫘";
  if (cultivo.includes("chile") || cultivo.includes("pimiento")) return "🌶️";
  if (cultivo.includes("tomate") || cultivo.includes("jitomate")) return "🍅";
  if (cultivo.includes("sorgo")) return "🌾";
  if (cultivo.includes("trigo")) return "🌾";
  if (cultivo.includes("papa")) return "🥔";
  if (cultivo.includes("aguacate")) return "🥑";

  return "🌱";
}

function formatearFecha(fecha?: string | null) {
  if (!fecha) return "Sin fecha";

  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) return "Sin fecha";

  return valor.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function CultivosPage() {
  const [cultivosApi, setCultivosApi] = useState<CultivoAPI[]>([]);
  const [parcelasApi, setParcelasApi] = useState<ParcelaAPI[]>([]);

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  const [nombreNuevo, setNombreNuevo] = useState("");
  const [variedadNueva, setVariedadNueva] = useState("");
  const [etapaNueva, setEtapaNueva] = useState("");
  const [fechaNueva, setFechaNueva] = useState("");
  const [parcelaNueva, setParcelaNueva] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setError("");

    try {
      const [respuestaCultivos, respuestaParcelas] = await Promise.all([
        apiFetch("/plantings"),
        apiFetch("/parcels"),
      ]);

      if (!respuestaCultivos.ok || !respuestaParcelas.ok) {
        throw new Error("No se pudieron consultar los datos del servidor.");
      }

      const [cultivos, parcelas] = await Promise.all([
        respuestaCultivos.json(),
        respuestaParcelas.json(),
      ]);

      setCultivosApi(Array.isArray(cultivos) ? cultivos : []);
      setParcelasApi(Array.isArray(parcelas) ? parcelas : []);
    } catch (error) {
      console.error("Error al cargar cultivos:", error);

      setError(
        "No fue posible consultar los cultivos. Comprueba que el backend esté funcionando.",
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    void cargarDatos();
  }, []);

  // Agrupar los registros por nombre de cultivo.
  const cultivosAgrupados = useMemo<CultivoAgrupado[]>(() => {
    const grupos = new Map<string, CultivoAgrupado>();

    for (const cultivo of cultivosApi) {
      const nombre = cultivo.crop?.trim() || "Sin nombre";

      if (!grupos.has(nombre)) {
        grupos.set(nombre, {
          nombre,
          parcelas: 0,
          hectareas: 0,
          variedades: [],
          etapas: [],
          registros: [],
        });
      }

      const grupo = grupos.get(nombre)!;

      grupo.registros.push(cultivo);

      if (
        cultivo.variety &&
        !grupo.variedades.includes(cultivo.variety)
      ) {
        grupo.variedades.push(cultivo.variety);
      }

      if (
        cultivo.phenologicalStage &&
        !grupo.etapas.includes(cultivo.phenologicalStage)
      ) {
        grupo.etapas.push(cultivo.phenologicalStage);
      }
    }

    for (const grupo of grupos.values()) {
      const idsParcelas = new Set(
        grupo.registros.map((cultivo) => cultivo.parcelId),
      );

      grupo.parcelas = idsParcelas.size;

      grupo.hectareas = [...idsParcelas].reduce((total, id) => {
        const parcela = parcelasApi.find((item) => item.id === id);

        return total + (Number(parcela?.area) || 0);
      }, 0);
    }

    return [...grupos.values()].sort((a, b) =>
      a.nombre.localeCompare(b.nombre, "es"),
    );
  }, [cultivosApi, parcelasApi]);

  // Parcelas que tienen por lo menos un cultivo registrado.
  const parcelasCultivadas = useMemo(() => {
    const ids = new Set(cultivosApi.map((cultivo) => cultivo.parcelId));

    return parcelasApi.filter((parcela) => ids.has(parcela.id));
  }, [cultivosApi, parcelasApi]);

  const hectareasTotales = parcelasCultivadas.reduce(
    (total, parcela) => total + (Number(parcela.area) || 0),
    0,
  );

  // Etapas disponibles para el filtro.
  const etapasDisponibles = useMemo(() => {
    return [
      ...new Set(
        cultivosApi
          .map((cultivo) => cultivo.phenologicalStage?.trim())
          .filter((etapa): etapa is string => Boolean(etapa)),
      ),
    ].sort((a, b) => a.localeCompare(b, "es"));
  }, [cultivosApi]);

  const filtrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return cultivosAgrupados.filter((cultivo) => {
      const coincideTexto =
        cultivo.nombre.toLowerCase().includes(texto) ||
        cultivo.variedades.some((variedad) =>
          variedad.toLowerCase().includes(texto),
        ) ||
        cultivo.etapas.some((etapa) =>
          etapa.toLowerCase().includes(texto),
        );

      const coincideFiltro =
        filtro === "Todos" || cultivo.etapas.includes(filtro);

      return coincideTexto && coincideFiltro;
    });
  }, [cultivosAgrupados, busqueda, filtro]);

  // Cultivo con mayor superficie registrada.
  const mayorSuperficie = [...cultivosAgrupados].sort(
    (a, b) => b.hectareas - a.hectareas,
  )[0];

  // Cultivo presente en más parcelas.
  const masParcelas = [...cultivosAgrupados].sort(
    (a, b) => b.parcelas - a.parcelas,
  )[0];

  async function registrarCultivo(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorFormulario("");

    if (!nombreNuevo.trim()) {
      setErrorFormulario("Escribe el nombre del cultivo.");
      return;
    }

    if (!parcelaNueva) {
      setErrorFormulario("Selecciona la parcela donde se establecerá.");
      return;
    }

    setGuardando(true);

    try {
      const respuesta = await apiFetch("/plantings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          crop: nombreNuevo.trim(),
          variety: variedadNueva.trim() || undefined,
          plantingDate: fechaNueva || undefined,
          phenologicalStage: etapaNueva.trim() || undefined,
          parcelId: Number(parcelaNueva),
        }),
      });

      if (!respuesta.ok) {
        const mensaje = await respuesta.text();

        throw new Error(mensaje || "No se pudo registrar el cultivo.");
      }

      setNombreNuevo("");
      setVariedadNueva("");
      setEtapaNueva("");
      setFechaNueva("");
      setParcelaNueva("");
      setModalAbierto(false);

      await cargarDatos();
    } catch (error) {
      console.error("Error al registrar cultivo:", error);

      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "No se pudo guardar el cultivo. Revisa la conexión.",
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8">
      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Producción agrícola
          </p>

          <h1 className="mt-1 text-3xl font-black">
            🌱 Cultivos
          </h1>

          <p className="mt-2 text-sm text-white/40">
            Consulta y administra los cultivos registrados en AgriBest.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setErrorFormulario("");
            setModalAbierto(true);
          }}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400"
        >
          + Registrar cultivo
        </button>
      </div>

      {/* ERROR DE CONEXIÓN */}
      {error && (
        <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-400/[0.06] p-4">
          <p className="text-xs font-bold text-red-300">{error}</p>

          <button
            type="button"
            onClick={() => void cargarDatos()}
            className="mt-3 rounded-lg bg-red-400/10 px-4 py-2 text-[10px] font-black text-red-200 hover:bg-red-400/20"
          >
            Reintentar conexión ↻
          </button>
        </div>
      )}

      {/* KPIs */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Tipos de cultivo
          </p>

          <p className="mt-2 text-3xl font-black">
            {cargando ? "—" : cultivosAgrupados.length}
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Registrados
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Superficie cultivada
          </p>

          <p className="mt-2 text-3xl font-black">
            {cargando ? "—" : hectareasTotales.toFixed(2)}
            <span className="ml-1 text-sm text-white/30">ha</span>
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Parcelas con cultivos
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Parcelas cultivadas
          </p>

          <p className="mt-2 text-3xl font-black">
            {cargando ? "—" : parcelasCultivadas.length}
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Con cultivos registrados
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase text-white/30">
            Registros de siembra
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-300">
            {cargando ? "—" : cultivosApi.length}
          </p>

          <p className="mt-1 text-[9px] text-emerald-300">
            Registros en PostgreSQL
          </p>
        </div>
      </div>

      {/* BUSCADOR */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar cultivo, variedad o etapa..."
            className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
          />

          <div className="flex gap-2 overflow-x-auto">
            {["Todos", ...etapasDisponibles].map((etapa) => (
              <button
                key={etapa}
                type="button"
                onClick={() => setFiltro(etapa)}
                className={`whitespace-nowrap rounded-xl px-4 py-3 text-[10px] font-black ${
                  filtro === etapa
                    ? "bg-emerald-500 text-[#062118]"
                    : "border border-white/[0.08] text-white/40"
                }`}
              >
                {etapa}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TABLA */}
      <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-black">Cultivos registrados</h2>

            <p className="mt-1 text-[10px] text-white/30">
              {filtrados.length} tipos de cultivo encontrados
            </p>
          </div>

          <button
            type="button"
            onClick={() => void cargarDatos()}
            disabled={cargando}
            className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-[10px] font-black text-emerald-300 hover:bg-emerald-400/[0.12] disabled:opacity-40"
          >
            Actualizar información ↻
          </button>
        </div>

        <div className="hidden grid-cols-6 gap-4 border-b border-white/[0.05] bg-white/[0.02] px-5 py-3 lg:grid">
          {[
            "Cultivo",
            "Variedad",
            "Parcelas",
            "Superficie",
            "Etapa",
            "Última siembra",
          ].map((titulo) => (
            <span
              key={titulo}
              className="text-[9px] font-black uppercase tracking-wider text-white/25"
            >
              {titulo}
            </span>
          ))}
        </div>

        {cargando && (
          <div className="px-6 py-16 text-center">
            <p className="text-sm font-bold text-emerald-300">
              Consultando cultivos...
            </p>

            <p className="mt-2 text-xs text-white/35">
              Espera mientras se reciben los datos del servidor.
            </p>
          </div>
        )}

        {!cargando &&
          filtrados.map((cultivo) => {
            const ultimaSiembra = cultivo.registros
              .filter((registro) => registro.plantingDate)
              .sort(
                (a, b) =>
                  new Date(b.plantingDate!).getTime() -
                  new Date(a.plantingDate!).getTime(),
              )[0];

            return (
              <div
                key={cultivo.nombre}
                className="grid grid-cols-1 gap-4 border-b border-white/[0.05] px-5 py-5 lg:grid-cols-6 lg:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-xl">
                    {obtenerIcono(cultivo.nombre)}
                  </div>

                  <div>
                    <p className="text-xs font-black">
                      {cultivo.nombre}
                    </p>

                    <p className="text-[9px] text-white/30">
                      {cultivo.registros.length} registros
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold">
                    {cultivo.variedades.length > 0
                      ? cultivo.variedades.join(", ")
                      : "Sin variedad"}
                  </p>

                  <p className="text-[8px] text-white/25">
                    Variedades registradas
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black">
                    {cultivo.parcelas}
                  </p>

                  <p className="text-[8px] text-white/25">
                    parcelas
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black">
                    {cultivo.hectareas.toFixed(2)}
                  </p>

                  <p className="text-[8px] text-white/25">
                    hectáreas
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-emerald-300">
                    {cultivo.etapas.length > 0
                      ? cultivo.etapas.join(", ")
                      : "Sin etapa"}
                  </p>

                  <p className="text-[8px] text-white/25">
                    Etapa fenológica
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold">
                    {formatearFecha(ultimaSiembra?.plantingDate)}
                  </p>

                  <p className="text-[8px] text-white/25">
                    Fecha de siembra
                  </p>
                </div>
              </div>
            );
          })}

        {!cargando && filtrados.length === 0 && (
          <div className="px-6 py-16 text-center">
            <div className="text-4xl opacity-30">🌱</div>

            <p className="mt-3 text-sm font-black text-white/60">
              No encontramos cultivos
            </p>

            <p className="mt-2 text-xs text-white/30">
              Registra un cultivo o modifica tu búsqueda.
            </p>
          </div>
        )}
      </div>

      {/* TARJETAS INFERIORES */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
            Mayor superficie
          </p>

          <p className="mt-3 text-xl font-black">
            {mayorSuperficie
              ? `${obtenerIcono(mayorSuperficie.nombre)} ${mayorSuperficie.nombre}`
              : "Sin registros"}
          </p>

          <p className="mt-1 text-[10px] text-emerald-300">
            {mayorSuperficie
              ? `${mayorSuperficie.hectareas.toFixed(2)} hectáreas`
              : "Todavía no hay cultivos"}
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Presencia en parcelas
          </p>

          <p className="mt-3 text-xl font-black">
            {masParcelas
              ? `${obtenerIcono(masParcelas.nombre)} ${masParcelas.nombre}`
              : "Sin registros"}
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            {masParcelas
              ? `${masParcelas.parcelas} parcelas asociadas`
              : "Todavía no hay cultivos"}
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
            Etapas registradas
          </p>

          <p className="mt-3 text-xl font-black">
            {etapasDisponibles.length}
          </p>

          <p className="mt-1 text-[10px] text-white/35">
            Etapas fenológicas diferentes
          </p>
        </div>
      </div>

      {/* MODAL REGISTRAR CULTIVO */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={registrarCultivo}
            className="my-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#0b241b] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/60">
                  Registro agrícola
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Nuevo cultivo
                </h2>

                <p className="mt-2 text-xs text-white/40">
                  Registra la siembra y relaciónala con una parcela.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                className="rounded-lg px-3 py-2 text-white/50 hover:bg-white/10 hover:text-white"
                aria-label="Cerrar formulario"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block text-xs font-bold text-white/70">
                Nombre del cultivo *
                <input
                  required
                  value={nombreNuevo}
                  onChange={(e) => setNombreNuevo(e.target.value)}
                  maxLength={100}
                  placeholder="Ej. Maíz"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/50"
                />
              </label>

              <label className="block text-xs font-bold text-white/70">
                Variedad
                <input
                  value={variedadNueva}
                  onChange={(e) => setVariedadNueva(e.target.value)}
                  maxLength={100}
                  placeholder="Ej. Blanco, híbrido..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/50"
                />
              </label>

              <label className="block text-xs font-bold text-white/70">
                Parcela *
                <select
                  required
                  value={parcelaNueva}
                  onChange={(e) => setParcelaNueva(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#102d22] px-4 py-3 text-xs text-white outline-none focus:border-emerald-400/50"
                >
                  <option value="">Selecciona una parcela</option>

                  {parcelasApi.map((parcela) => (
                    <option key={parcela.id} value={parcela.id}>
                      {parcela.name} — {Number(parcela.area || 0).toFixed(2)} ha
                    </option>
                  ))}
                </select>

                {parcelasApi.length === 0 && (
                  <span className="mt-2 block text-[10px] text-yellow-300">
                    Primero necesitas registrar una parcela.
                  </span>
                )}
              </label>

              <label className="block text-xs font-bold text-white/70">
                Etapa fenológica
                <select
                  value={etapaNueva}
                  onChange={(e) => setEtapaNueva(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#102d22] px-4 py-3 text-xs text-white outline-none focus:border-emerald-400/50"
                >
                  <option value="">Selecciona una etapa</option>
                  <option value="Germinación">Germinación</option>
                  <option value="Emergencia">Emergencia</option>
                  <option value="Vegetativo">Vegetativo</option>
                  <option value="Floración">Floración</option>
                  <option value="Fructificación">Fructificación</option>
                  <option value="Maduración">Maduración</option>
                  <option value="Cosecha">Cosecha</option>
                </select>
              </label>

              <label className="block text-xs font-bold text-white/70">
                Fecha de siembra
                <input
                  type="date"
                  value={fechaNueva}
                  onChange={(e) => setFechaNueva(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white outline-none focus:border-emerald-400/50"
                />
              </label>
            </div>

            {errorFormulario && (
              <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-3">
                <p className="text-[10px] text-red-300">
                  {errorFormulario}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 hover:bg-white/[0.05]"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={guardando || parcelasApi.length === 0}
                className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {guardando ? "Guardando..." : "Guardar cultivo"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
