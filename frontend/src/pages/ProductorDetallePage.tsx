import { apiFetch } from "../api";

import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

type ProductorApi = {
  id: number;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdAt?: string;
};

type ParcelaApi = {
  id: number;
  name: string;
  area?: number | null;
  irrigationType?: string | null;
  soilType?: string | null;
  location?: string | null;
  producerId: number;
};

type CultivoApi = {
  id: number;
  crop: string;
  variety?: string | null;
  plantingDate?: string | null;
  phenologicalStage?: string | null;
  createdAt?: string;
  parcelId: number;
};

function obtenerIniciales(nombre: string) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

function formatoFecha(fecha?: string | null) {
  if (!fecha) return "Fecha no disponible";

  const resultado = new Date(fecha);

  if (Number.isNaN(resultado.getTime())) {
    return "Fecha no disponible";
  }

  return resultado.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function estadoParcela(estado: string) {
  if (estado === "Registrada") {
    return "border-emerald-400/20 bg-emerald-500/10 text-emerald-300";
  }

  return "border-white/10 bg-white/[0.04] text-white/40";
}

export default function ProductorDetallePage() {
  const { id } = useParams();

  const [pestana, setPestana] = useState("Resumen");

  const [productor, setProductor] = useState<ProductorApi | null>(null);
  const [parcelasApi, setParcelasApi] = useState<ParcelaApi[]>([]);
  const [cultivosApi, setCultivosApi] = useState<CultivoApi[]>([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarExpediente() {
      setCargando(true);
      setError("");

      try {
        const idProductor = Number(id);

        if (!id || !Number.isInteger(idProductor) || idProductor <= 0) {
          throw new Error("El identificador del productor no es válido.");
        }

        const [respuestaProductores, respuestaParcelas, respuestaCultivos] =
          await Promise.all([
            apiFetch("/producers"),
            apiFetch("/parcels"),
            apiFetch("/plantings"),
          ]);

        if (
          !respuestaProductores.ok ||
          !respuestaParcelas.ok ||
          !respuestaCultivos.ok
        ) {
          throw new Error(
            "No se pudieron consultar los datos del expediente. Verifica que el backend esté funcionando.",
          );
        }

        const [productores, parcelas, cultivos] = await Promise.all([
          respuestaProductores.json(),
          respuestaParcelas.json(),
          respuestaCultivos.json(),
        ]);

        if (!Array.isArray(productores)) {
          throw new Error("La respuesta de productores no es válida.");
        }

        if (!Array.isArray(parcelas) || !Array.isArray(cultivos)) {
          throw new Error("La respuesta de parcelas o cultivos no es válida.");
        }

        const productorEncontrado = productores.find(
          (elemento: ProductorApi) => elemento.id === idProductor,
        );

        if (!productorEncontrado) {
          throw new Error("No se encontró el productor solicitado.");
        }

        if (activo) {
          setProductor(productorEncontrado);

          setParcelasApi(
            parcelas.filter(
              (parcela: ParcelaApi) =>
                parcela.producerId === idProductor,
            ),
          );

          setCultivosApi(cultivos);
        }
      } catch (error) {
        console.error("Error al cargar el expediente:", error);

        if (activo) {
          setError(
            error instanceof Error
              ? error.message
              : "Ocurrió un error al cargar el expediente.",
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarExpediente();

    return () => {
      activo = false;
    };
  }, [id]);

  const parcelas = useMemo(() => {
    return parcelasApi.map((parcela) => {
      const cultivosParcela = cultivosApi.filter(
        (cultivo) => cultivo.parcelId === parcela.id,
      );

      const nombresCultivos = [
        ...new Set(
          cultivosParcela
            .map((cultivo) => cultivo.crop)
            .filter(Boolean),
        ),
      ];

      return {
        ...parcela,
        cultivos: cultivosParcela,
        cultivo:
          nombresCultivos.length > 0
            ? nombresCultivos.join(", ")
            : "Sin cultivos registrados",
      };
    });
  }, [parcelasApi, cultivosApi]);

  const hectareas = useMemo(() => {
    return parcelas.reduce(
      (total, parcela) => total + Number(parcela.area ?? 0),
      0,
    );
  }, [parcelas]);

  const nombresCultivos = useMemo(() => {
    return [
      ...new Set(
        parcelas.flatMap((parcela) =>
          parcela.cultivos.map((cultivo) => cultivo.crop),
        ),
      ),
    ];
  }, [parcelas]);

  const registrosCultivo = useMemo(() => {
    return parcelas.flatMap((parcela) =>
      parcela.cultivos.map((cultivo) => ({
        ...cultivo,
        nombreParcela: parcela.name,
      })),
    );
  }, [parcelas]);

  const ultimaPlantacion = useMemo(() => {
    return [...registrosCultivo].sort((a, b) => {
      const fechaA = new Date(
        a.plantingDate || a.createdAt || 0,
      ).getTime();

      const fechaB = new Date(
        b.plantingDate || b.createdAt || 0,
      ).getTime();

      return fechaB - fechaA;
    })[0];
  }, [registrosCultivo]);

  if (cargando) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#061b15] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-emerald-400/20 border-t-emerald-400" />
          <p className="mt-4 text-xs font-bold text-white/50">
            Cargando expediente del productor...
          </p>
        </div>
      </div>
    );
  }

  if (error || !productor) {
    return (
      <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
        <Link
          to="/ingeniero/productores"
          className="text-[10px] font-black uppercase tracking-wider text-emerald-300/60 hover:text-emerald-300"
        >
          ← Volver a productores
        </Link>

        <div className="mt-8 rounded-3xl border border-red-400/20 bg-red-500/[0.06] p-6">
          <p className="text-sm font-black text-red-300">
            No se pudo cargar el expediente
          </p>

          <p className="mt-2 text-xs leading-5 text-white/50">
            {error || "No se encontró la información del productor."}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-black text-[#061b15] transition hover:bg-emerald-400"
          >
            Intentar nuevamente
          </button>
        </div>
      </div>
    );
  }

  const iniciales = obtenerIniciales(productor.name);
  const ubicaciones = [
    ...new Set(
      parcelas
        .map((parcela) => parcela.location?.trim())
        .filter((ubicacion): ubicacion is string => Boolean(ubicacion)),
    ),
  ];

  const ubicacion =
    ubicaciones.length > 0
      ? ubicaciones.join(" · ")
      : "Sin ubicación registrada";

  const estado = parcelas.length > 0 ? "Con parcelas" : "Sin parcelas";

  const cultivoPrincipal = nombresCultivos[0] || "Sin cultivos";

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-6">
        <Link
          to="/ingeniero/productores"
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-emerald-300/60 transition hover:text-emerald-300"
        >
          ← Volver a productores
        </Link>
      </div>

      {/* INFORMACIÓN DEL PRODUCTOR */}
      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-lg font-black shadow-lg shadow-emerald-950/20">
              {iniciales}
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
                Expediente del productor
              </p>

              <h1 className="mt-1 text-2xl font-black tracking-tight">
                {productor.name}
              </h1>

              <p className="mt-1 text-xs text-white/35">
                Productor agrícola · ID {productor.id}
              </p>
            </div>
          </div>

          <span
            className={`w-fit rounded-full border px-4 py-2 text-[9px] font-black ${
              parcelas.length > 0
                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                : "border-amber-400/20 bg-amber-500/10 text-amber-300"
            }`}
          >
            ● {estado}
          </span>
        </div>

        {/* DATOS */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Teléfono
            </p>
            <p className="mt-2 text-xs font-bold text-white/70">
              {productor.phone || "Sin teléfono registrado"}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Correo
            </p>
            <p className="mt-2 truncate text-xs font-bold text-white/70">
              {productor.email || "Sin correo registrado"}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Ubicación
            </p>
            <p className="mt-2 break-words text-xs font-bold text-white/70">
              {ubicacion}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.035] p-4">
            <p className="text-[8px] font-black uppercase text-white/25">
              Superficie
            </p>
            <p className="mt-2 text-xs font-bold text-emerald-300">
              {hectareas.toFixed(2)} ha
            </p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Parcelas
          </p>
          <p className="mt-3 text-3xl font-black">
            {parcelas.length}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Unidades agrícolas
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Superficie
          </p>
          <p className="mt-3 text-3xl font-black">
            {hectareas.toFixed(2)}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Hectáreas registradas
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Cultivos
          </p>
          <p className="mt-3 text-3xl font-black">
            {nombresCultivos.length}
          </p>
          <p className="mt-1 text-[10px] text-white/30">
            Tipos registrados
          </p>
        </div>

        <div className="rounded-3xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-emerald-200/40">
            Condición general
          </p>
          <p className="mt-3 text-2xl font-black text-emerald-300">
            Sin evaluar
          </p>
          <p className="mt-1 text-[10px] text-emerald-200/40">
            Pendiente de monitoreo
          </p>
        </div>
      </div>

      {/* PESTAÑAS */}
      <div className="mt-6 flex gap-2 border-b border-white/[0.07] pb-3">
        {["Resumen", "Parcelas", "Actividades"].map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setPestana(item)}
            className={`rounded-xl px-4 py-2.5 text-[10px] font-black transition ${
              pestana === item
                ? "bg-emerald-500 text-[#061b15]"
                : "bg-white/[0.025] text-white/40 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* RESUMEN */}
      {pestana === "Resumen" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Resumen agronómico
            </p>

            <h2 className="mt-2 text-lg font-black">
              Situación actual
            </h2>

            <p className="mt-3 text-xs leading-6 text-white/40">
              Este expediente contiene la información registrada del
              productor, sus parcelas y los cultivos asociados. Los
              indicadores de condición agronómica estarán disponibles
              cuando existan registros de monitoreo.
            </p>

            <div className="mt-5 space-y-3">
              {[
                ["Parcelas registradas", String(parcelas.length)],
                ["Superficie total", `${hectareas.toFixed(2)} ha`],
                ["Cultivo principal", cultivoPrincipal],
                ["Tipos de cultivo", String(nombresCultivos.length)],
              ].map(([nombre, valor]) => (
                <div
                  key={nombre}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.035] p-3"
                >
                  <span className="text-[10px] font-bold text-white/35">
                    {nombre}
                  </span>

                  <span className="text-right text-xs font-black text-white/75">
                    {valor}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Último registro de cultivo
            </p>

            {ultimaPlantacion ? (
              <>
                <h2 className="mt-2 text-lg font-black">
                  {ultimaPlantacion.crop}
                </h2>

                <p className="mt-2 text-xs text-white/35">
                  {ultimaPlantacion.nombreParcela} ·{" "}
                  {formatoFecha(
                    ultimaPlantacion.plantingDate ||
                      ultimaPlantacion.createdAt,
                  )}
                </p>

                <div className="mt-5 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] p-4">
                  <p className="text-[9px] font-black uppercase text-emerald-300/50">
                    Etapa fenológica
                  </p>

                  <p className="mt-2 text-xs leading-5 text-white/55">
                    {ultimaPlantacion.phenologicalStage ||
                      "Sin etapa fenológica registrada"}
                  </p>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-lg font-black">
                  Sin registros disponibles
                </h2>

                <p className="mt-2 text-xs leading-5 text-white/35">
                  Todavía no existen registros de cultivos asociados
                  a las parcelas de este productor.
                </p>
              </>
            )}

            <button
              type="button"
              onClick={() => setPestana("Actividades")}
              className="mt-5 w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-xs font-black text-white/55 transition hover:bg-white/[0.06] hover:text-white"
            >
              Ver registros de cultivo
            </button>
          </div>
        </div>
      )}

      {/* PARCELAS */}
      {pestana === "Parcelas" && (
        <div className="mt-6">
          {parcelas.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {parcelas.map((parcela) => (
                <div
                  key={parcela.id}
                  className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                        Parcela · ID {parcela.id}
                      </p>

                      <h2 className="mt-1 text-lg font-black">
                        {parcela.name}
                      </h2>

                      <p className="mt-1 text-xs text-white/35">
                        {parcela.area != null
                          ? `${Number(parcela.area).toFixed(2)} ha`
                          : "Superficie no registrada"}
                      </p>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-1 text-[9px] font-black ${estadoParcela(
                        "Registrada",
                      )}`}
                    >
                      Registrada
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="rounded-2xl bg-white/[0.035] p-3">
                      <p className="text-[8px] font-black uppercase text-white/25">
                        Cultivo
                      </p>
                      <p className="mt-1 text-sm font-bold text-white/80">
                        {parcela.cultivo}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-2xl bg-white/[0.035] p-3">
                        <p className="text-[8px] font-black uppercase text-white/25">
                          Tipo de suelo
                        </p>
                        <p className="mt-1 text-xs font-bold text-white/70">
                          {parcela.soilType || "No registrado"}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.035] p-3">
                        <p className="text-[8px] font-black uppercase text-white/25">
                          Tipo de riego
                        </p>
                        <p className="mt-1 text-xs font-bold text-white/70">
                          {parcela.irrigationType || "No registrado"}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.035] p-3">
                      <p className="text-[8px] font-black uppercase text-white/25">
                        Ubicación
                      </p>
                      <p className="mt-1 break-words text-xs font-bold text-white/70">
                        {parcela.location || "No registrada"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-2xl bg-white/[0.035] p-3">
                        <p className="text-[8px] font-black uppercase text-white/25">
                          NDVI
                        </p>
                        <p className="mt-1 text-sm font-black text-white/40">
                          No disponible
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.035] p-3">
                        <p className="text-[8px] font-black uppercase text-white/25">
                          Humedad
                        </p>
                        <p className="mt-1 text-sm font-black text-white/40">
                          No disponible
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-8 text-center">
              <p className="text-sm font-black text-white/70">
                No hay parcelas registradas
              </p>

              <p className="mt-2 text-xs text-white/35">
                Este productor todavía no tiene parcelas asociadas.
              </p>
            </div>
          )}
        </div>
      )}

      {/* REGISTROS DE CULTIVO */}
      {pestana === "Actividades" && (
        <div className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-sm font-black">
            Registros de cultivo
          </p>

          <p className="mt-1 text-[10px] text-white/30">
            Registros reales asociados a las parcelas de este productor.
          </p>

          <div className="mt-5 space-y-3">
            {registrosCultivo.length > 0 ? (
              registrosCultivo.map((registro) => (
                <div
                  key={registro.id}
                  className="flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-xs font-black text-white/80">
                      {registro.crop}
                    </p>

                    <p className="mt-1 text-[10px] text-white/30">
                      {registro.nombreParcela} ·{" "}
                      {formatoFecha(
                        registro.plantingDate || registro.createdAt,
                      )}
                    </p>

                    {registro.variety && (
                      <p className="mt-1 text-[10px] text-white/40">
                        Variedad: {registro.variety}
                      </p>
                    )}
                  </div>

                  <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[9px] font-black text-emerald-300">
                    {registro.phenologicalStage ||
                      "Sin etapa registrada"}
                  </span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-6 text-center">
                <p className="text-xs font-black text-white/60">
                  No hay registros de cultivo
                </p>

                <p className="mt-2 text-[10px] text-white/30">
                  Cuando se registren cultivos en las parcelas de este
                  productor, aparecerán aquí.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
