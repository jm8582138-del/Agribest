import { apiFetch } from "../api";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

type Productor = {
  id: number;
  name: string;
  phone?: string | null;
  email?: string | null;
};

type ParcelaAPI = {
  id: number;
  name: string;
  area?: number | null;
  irrigationType?: string | null;
  soilType?: string | null;
  location?: string | null;
  producerId: number;
};

type CultivoAPI = {
  id: number;
  crop: string;
  variety?: string | null;
  phenologicalStage?: string | null;
  parcelId: number;
};

type Parcela = {
  id: number;
  nombre: string;
  productor: string;
  productorId: number;
  superficie: number;
  riego: string;
  suelo: string;
  ubicacion: string;
  cultivos: string[];
  coordenadas: [number, number] | null;
};


function obtenerCoordenadas(
  ubicacion?: string | null,
): [number, number] | null {
  if (!ubicacion) return null;

  const coincidencia = ubicacion.match(
    /^\s*(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)\s*$/,
  );

  if (!coincidencia) return null;

  const latitud = Number(coincidencia[1]);
  const longitud = Number(coincidencia[2]);

  if (
    !Number.isFinite(latitud) ||
    !Number.isFinite(longitud) ||
    latitud < -90 ||
    latitud > 90 ||
    longitud < -180 ||
    longitud > 180
  ) {
    return null;
  }

  return [latitud, longitud];
}

async function consultarAPI<T>(ruta: string): Promise<T> {
  const respuesta = await apiFetch(`${ruta}`);

  if (!respuesta.ok) {
    throw new Error(
      `Error al consultar ${ruta}: HTTP ${respuesta.status}`,
    );
  }

  return respuesta.json() as Promise<T>;
}

export default function ParcelasPage() {
  const [parcelasAPI, setParcelasAPI] = useState<ParcelaAPI[]>([]);
  const [productores, setProductores] = useState<Productor[]>([]);
  const [cultivosAPI, setCultivosAPI] = useState<CultivoAPI[]>([]);

  const [busqueda, setBusqueda] = useState("");
  const [filtroCultivo, setFiltroCultivo] = useState("Todos");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  const [nombre, setNombre] = useState("");
  const [productorId, setProductorId] = useState("");
  const [superficie, setSuperficie] = useState("");
  const [tipoSuelo, setTipoSuelo] = useState("");
  const [tipoRiego, setTipoRiego] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [parcelaSeleccionada, setParcelaSeleccionada] =
    useState<number | null>(null);

  async function cargarDatos() {
    setCargando(true);
    setError("");

    try {
      const [datosParcelas, datosProductores, datosCultivos] =
        await Promise.all([
          consultarAPI<ParcelaAPI[]>("/parcels"),
          consultarAPI<Productor[]>("/producers"),
          consultarAPI<CultivoAPI[]>("/plantings"),
        ]);

      setParcelasAPI(datosParcelas);
      setProductores(datosProductores);
      setCultivosAPI(datosCultivos);
    } catch (err) {
      console.error("Error al cargar información:", err);

      setError(
        err instanceof Error
          ? err.message
          : "No fue posible conectar con el servidor.",
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    void cargarDatos();
  }, []);

  const parcelas: Parcela[] = useMemo(() => {
    return parcelasAPI.map((parcela) => {
      const productor = productores.find(
        (item) => item.id === parcela.producerId,
      );

      const plantaciones = cultivosAPI.filter(
        (item) => item.parcelId === parcela.id,
      );

      return {
        id: parcela.id,
        nombre: parcela.name,
        productor: productor?.name ?? "Productor no encontrado",
        productorId: parcela.producerId,
        superficie: Number(parcela.area ?? 0),
        riego: parcela.irrigationType || "No especificado",
        suelo: parcela.soilType || "No especificado",
        ubicacion: parcela.location || "Sin ubicación registrada",
        cultivos: [
          ...new Set(
            plantaciones
              .map((plantacion) => plantacion.crop)
              .filter(Boolean),
          ),
        ],
        coordenadas: obtenerCoordenadas(parcela.location),
      };
    });
  }, [parcelasAPI, productores, cultivosAPI]);

  const parcelasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return parcelas.filter((parcela) => {
      const coincideTexto =
        parcela.nombre.toLowerCase().includes(texto) ||
        parcela.productor.toLowerCase().includes(texto) ||
        parcela.ubicacion.toLowerCase().includes(texto) ||
        parcela.cultivos.some((cultivo) =>
          cultivo.toLowerCase().includes(texto),
        );

      const coincideCultivo =
        filtroCultivo === "Todos" ||
        parcela.cultivos.includes(filtroCultivo);

      return coincideTexto && coincideCultivo;
    });
  }, [parcelas, busqueda, filtroCultivo]);

  const cultivosDisponibles = [
    "Todos",
    ...new Set(parcelas.flatMap((parcela) => parcela.cultivos)),
  ];

  const superficieTotal = parcelas.reduce(
    (total, parcela) => total + parcela.superficie,
    0,
  );

  const productoresConParcelas = new Set(
    parcelas.map((parcela) => parcela.productorId),
  ).size;

  const seleccionada =
    parcelas.find((parcela) => parcela.id === parcelaSeleccionada) ??
    parcelasFiltradas[0] ??
    parcelas[0] ??
    null;

  async function crearParcela(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorFormulario("");

    if (!nombre.trim()) {
      setErrorFormulario("Escribe el nombre de la parcela.");
      return;
    }

    if (!productorId) {
      setErrorFormulario("Selecciona un productor.");
      return;
    }

    if (
      superficie !== "" &&
      (!Number.isFinite(Number(superficie)) ||
        Number(superficie) < 0)
    ) {
      setErrorFormulario("Introduce una superficie válida.");
      return;
    }

    setGuardando(true);

    try {
      const respuesta = await apiFetch(`/parcels`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nombre.trim(),
          producerId: Number(productorId),
          ...(superficie !== ""
            ? { area: Number(superficie) }
            : {}),
          ...(tipoSuelo.trim()
            ? { soilType: tipoSuelo.trim() }
            : {}),
          ...(tipoRiego.trim()
            ? { irrigationType: tipoRiego.trim() }
            : {}),
          ...(ubicacion.trim()
            ? { location: ubicacion.trim() }
            : {}),
        }),
      });

      if (!respuesta.ok) {
        const detalle = await respuesta.text();
        throw new Error(
          detalle || `Error HTTP ${respuesta.status}`,
        );
      }

      const nuevaParcela: ParcelaAPI = await respuesta.json();

      setNombre("");
      setProductorId("");
      setSuperficie("");
      setTipoSuelo("");
      setTipoRiego("");
      setUbicacion("");
      setModalAbierto(false);

      await cargarDatos();
      setParcelaSeleccionada(nuevaParcela.id);
    } catch (err) {
      console.error("Error al guardar parcela:", err);

      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No fue posible registrar la parcela.",
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="min-h-screen space-y-5 bg-[#F5F8F2] p-4 sm:p-6 lg:p-8">
      {/* Encabezado */}
      <section className="relative overflow-hidden rounded-[22px] border border-[#DDE7DA] bg-gradient-to-br from-[#F9FCF7] via-white to-[#EEF6E9] px-6 py-6 shadow-sm">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#B9D77A]/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#718773]">
              Gestión agrícola
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#15231A]">
              Parcelas
            </h1>

            <p className="mt-2 max-w-xl text-xs leading-5 text-[#7B887E]">
              Consulta y administra las unidades productivas de tus
              productores.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrorFormulario("");
              setModalAbierto(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#173D2A] to-[#286040] px-4 py-3 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <span className="text-base">＋</span>
            Nueva parcela
          </button>
        </div>
      </section>

      {/* Error de conexión */}
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-semibold text-red-700">
            No se pudieron cargar los datos
          </p>

          <p className="mt-1 text-xs text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => void cargarDatos()}
            className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-xs font-bold text-red-800"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* Indicadores */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DFE7DD] bg-white p-5 shadow-sm">
          <p className="text-[9px] font-medium uppercase tracking-wider text-[#9AA49A]">
            Unidades productivas
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#17251D]">
            {cargando ? "…" : parcelas.length}
          </p>

          <p className="mt-1 text-[10px] text-[#89958A]">
            Parcelas registradas
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFE7DD] bg-white p-5 shadow-sm">
          <p className="text-[9px] font-medium uppercase tracking-wider text-[#9AA49A]">
            Superficie registrada
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#17251D]">
            {cargando ? "…" : superficieTotal.toFixed(2)}
            <span className="ml-1 text-sm text-[#8D998F]">ha</span>
          </p>

          <p className="mt-1 text-[10px] text-[#89958A]">
            Suma de las áreas capturadas
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFE7DD] bg-white p-5 shadow-sm">
          <p className="text-[9px] font-medium uppercase tracking-wider text-[#9AA49A]">
            Productores asociados
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#17251D]">
            {cargando ? "…" : productoresConParcelas}
          </p>

          <p className="mt-1 text-[10px] text-[#89958A]">
            Con parcelas registradas
          </p>
        </div>
      </section>

      {/* Búsqueda y filtros */}
      <section className="rounded-2xl border border-[#DFE7DD] bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="Buscar parcela, productor o cultivo..."
            className="min-w-0 flex-1 rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-xs text-[#39463B] outline-none focus:border-[#AFC99C]"
          />

          <select
            value={filtroCultivo}
            onChange={(evento) => setFiltroCultivo(evento.target.value)}
            className="rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-xs text-[#536156] outline-none"
          >
            {cultivosDisponibles.map((cultivo) => (
              <option key={cultivo} value={cultivo}>
                {cultivo}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setBusqueda("");
              setFiltroCultivo("Todos");
            }}
            className="rounded-xl bg-[#F0F4EE] px-4 py-3 text-xs font-semibold text-[#536156] hover:bg-[#E8EFE5]"
          >
            Limpiar filtros
          </button>

          <button
            type="button"
            onClick={() => void cargarDatos()}
            disabled={cargando}
            className="rounded-xl bg-[#173D2A] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50"
          >
            {cargando ? "Cargando..." : "Actualizar ↻"}
          </button>
        </div>
      </section>

      {/* Listado y mapa */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.03fr_0.97fr]">
        <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-sm">
          <div className="border-b border-[#E8EEE6] px-5 py-4">
            <h2 className="text-sm font-semibold text-[#1C291F]">
              Unidades productivas
            </h2>

            <p className="mt-1 text-[10px] text-[#99A49A]">
              {cargando
                ? "Consultando base de datos..."
                : `${parcelasFiltradas.length} parcelas encontradas`}
            </p>
          </div>

          <div className="max-h-[650px] overflow-y-auto">
            {parcelasFiltradas.map((parcela) => (
              <button
                type="button"
                key={parcela.id}
                onClick={() => setParcelaSeleccionada(parcela.id)}
                className={`w-full border-b border-[#EEF2EC] px-5 py-4 text-left transition ${
                  seleccionada?.id === parcela.id
                    ? "bg-[#F1F8EF]"
                    : "bg-white hover:bg-[#FAFCF9]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3E5] text-lg text-[#438153]">
                    🌱
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#263329]">
                        {parcela.nombre}
                      </h3>

                      <span className="rounded-full bg-[#EAF5E9] px-2 py-1 text-[9px] font-bold text-[#4D8956]">
                        Registrada
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-[#8A958B]">
                      {parcela.productor}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-lg bg-[#F0F5EC] px-2.5 py-1.5 text-[10px] text-[#55755A]">
                        {parcela.superficie.toFixed(2)} ha
                      </span>

                      {parcela.cultivos.map((cultivo) => (
                        <span
                          key={cultivo}
                          className="rounded-lg bg-[#F7F0DD] px-2.5 py-1.5 text-[10px] text-[#8A7135]"
                        >
                          {cultivo}
                        </span>
                      ))}

                      {parcela.cultivos.length === 0 && (
                        <span className="text-[10px] text-[#9AA49A]">
                          Sin cultivos registrados
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[10px] text-[#8A958B]">
                      Suelo: {parcela.suelo} · Riego: {parcela.riego}
                    </p>
                  </div>
                </div>
              </button>
            ))}

            {!cargando &&
              !error &&
              parcelasFiltradas.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <p className="text-sm font-semibold text-[#344036]">
                    No encontramos parcelas
                  </p>

                  <p className="mt-2 text-xs text-[#9AA49A]">
                    Registra una parcela o cambia los filtros.
                  </p>
                </div>
              )}

            {cargando && (
              <p className="px-5 py-12 text-center text-xs text-[#718071]">
                Cargando información...
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* Mapa */}
          <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-sm">
            <div className="border-b border-[#E8EEE6] px-5 py-4">
              <h2 className="text-sm font-semibold text-[#1C291F]">
                Mapa operativo
              </h2>

              <p className="mt-1 text-[10px] text-[#99A49A]">
                Ubicaciones con coordenadas registradas.
              </p>
            </div>

            <div className="h-[330px]">
              {parcelas.some((parcela) => parcela.coordenadas) ? (
                <MapContainer
                  key={seleccionada?.id ?? "mapa"}
                  center={
                    seleccionada?.coordenadas ??
                    parcelas.find((parcela) => parcela.coordenadas)!
                      .coordenadas!
                  }
                  zoom={13}
                  scrollWheelZoom={false}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {parcelas
                    .filter(
                      (
                        parcela,
                      ): parcela is Parcela & {
                        coordenadas: [number, number];
                      } => parcela.coordenadas !== null,
                    )
                    .map((parcela) => (
                      <CircleMarker
                        key={parcela.id}
                        center={parcela.coordenadas}
                        radius={
                          seleccionada?.id === parcela.id ? 10 : 7
                        }
                        pathOptions={{
                          color: "#FFFFFF",
                          weight: 2,
                          fillColor: "#438153",
                          fillOpacity: 0.9,
                        }}
                      >
                        <Popup>
                          <strong>{parcela.nombre}</strong>
                          <br />
                          {parcela.productor}
                          <br />
                          {parcela.superficie.toFixed(2)} ha
                        </Popup>
                      </CircleMarker>
                    ))}
                </MapContainer>
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-[#F8FAF7] px-8 text-center">
                  <span className="text-3xl">📍</span>

                  <p className="mt-3 text-sm font-semibold text-[#344036]">
                    Sin coordenadas registradas
                  </p>

                  <p className="mt-2 max-w-xs text-xs leading-5 text-[#89958A]">
                    Escribe la latitud y longitud separadas por una coma
                    en el campo de ubicación para colocar la parcela en
                    el mapa.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Detalle de parcela */}
          {seleccionada && (
            <div className="overflow-hidden rounded-2xl border border-[#DFE7DD] bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#173D2A] to-[#2B6443] px-5 py-5 text-white">
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#B9D77A]">
                  Detalle de parcela
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  {seleccionada.nombre}
                </h2>

                <p className="mt-1 text-xs text-white/65">
                  Productor: {seleccionada.productor}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-5">
                <div className="rounded-xl bg-[#F8FAF7] p-3">
                  <p className="text-[9px] uppercase text-[#89958A]">
                    Superficie
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#354336]">
                    {seleccionada.superficie.toFixed(2)} ha
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAF7] p-3">
                  <p className="text-[9px] uppercase text-[#89958A]">
                    Cultivos
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#354336]">
                    {seleccionada.cultivos.join(", ") || "Sin registro"}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAF7] p-3">
                  <p className="text-[9px] uppercase text-[#89958A]">
                    Tipo de suelo
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#354336]">
                    {seleccionada.suelo}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAF7] p-3">
                  <p className="text-[9px] uppercase text-[#89958A]">
                    Tipo de riego
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#354336]">
                    {seleccionada.riego}
                  </p>
                </div>

                <div className="col-span-2 rounded-xl bg-[#F8FAF7] p-3">
                  <p className="text-[9px] uppercase text-[#89958A]">
                    Ubicación
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#354336]">
                    {seleccionada.ubicacion}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modal para registrar parcelas */}
      {modalAbierto && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form
            onSubmit={crearParcela}
            className="my-6 w-full max-w-lg rounded-3xl border border-[#DFE7DD] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[#17251D]">
                  Nueva parcela
                </h2>

                <p className="mt-2 text-xs text-[#89958A]">
                  Registra una unidad productiva en AgriBest.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                className="rounded-lg px-3 py-2 text-[#718071] hover:bg-[#F0F4EE]"
              >
                ✕
              </button>
            </div>

            <label className="mt-5 block text-xs font-semibold text-[#536156]">
              Nombre de la parcela *
              <input
                required
                maxLength={120}
                value={nombre}
                onChange={(evento) => setNombre(evento.target.value)}
                placeholder="Ej. Parcela norte"
                className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
              />
            </label>

            <label className="mt-4 block text-xs font-semibold text-[#536156]">
              Productor asociado *
              <select
                required
                value={productorId}
                onChange={(evento) => setProductorId(evento.target.value)}
                className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
              >
                <option value="">Selecciona un productor</option>

                {productores.map((productor) => (
                  <option key={productor.id} value={productor.id}>
                    {productor.name}
                  </option>
                ))}
              </select>

              {productores.length === 0 && !cargando && (
                <span className="mt-2 block text-[10px] text-amber-700">
                  Primero registra un productor.
                </span>
              )}
            </label>

            <label className="mt-4 block text-xs font-semibold text-[#536156]">
              Superficie en hectáreas
              <input
                type="number"
                min="0"
                step="0.01"
                value={superficie}
                onChange={(evento) => setSuperficie(evento.target.value)}
                placeholder="Ej. 5.50"
                className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
              />
            </label>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#536156]">
                Tipo de suelo
                <input
                  value={tipoSuelo}
                  onChange={(evento) => setTipoSuelo(evento.target.value)}
                  maxLength={100}
                  placeholder="Ej. Franco"
                  className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
                />
              </label>

              <label className="block text-xs font-semibold text-[#536156]">
                Tipo de riego
                <input
                  value={tipoRiego}
                  onChange={(evento) => setTipoRiego(evento.target.value)}
                  maxLength={100}
                  placeholder="Ej. Goteo"
                  className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
                />
              </label>
            </div>

            <label className="mt-4 block text-xs font-semibold text-[#536156]">
              Ubicación
              <input
                value={ubicacion}
                onChange={(evento) => setUbicacion(evento.target.value)}
                maxLength={200}
                placeholder="Localidad o latitud,longitud"
                className="mt-2 w-full rounded-xl border border-[#E0E6E1] bg-[#FBFCFA] px-4 py-3 text-sm text-[#39463B] outline-none focus:border-[#AFC99C]"
              />

              <span className="mt-1 block text-[10px] font-normal text-[#89958A]">
                Para mostrarla en el mapa, introduce por ejemplo:
                19.5104,-98.8826
              </span>
            </label>

            {errorFormulario && (
              <p className="mt-4 break-words rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {errorFormulario}
              </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setModalAbierto(false)}
                disabled={guardando}
                className="rounded-xl border border-[#E0E6E1] px-5 py-3 text-xs font-semibold text-[#536156] disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={guardando || productores.length === 0}
                className="rounded-xl bg-[#173D2A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#286040] disabled:opacity-50"
              >
                {guardando ? "Guardando..." : "Guardar parcela"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
