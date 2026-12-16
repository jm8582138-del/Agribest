// Utilidades compartidas por las pantallas que leen datos del backend.

export type ProductorApi = { id: number; name: string };

export type CultivoApi = {
  id: number;
  crop: string;
  variety?: string | null;
  phenologicalStage?: string | null;
  plantingDate?: string | null;
  parcelId: number;
};

export type ParcelaApi = {
  id: number;
  name: string;
  area?: number | null;
  irrigationType?: string | null;
  soilType?: string | null;
  location?: string | null;
  createdAt?: string;
  producerId: number;
  producer?: ProductorApi | null;
  plantings?: CultivoApi[];
};

export type Prioridad = "Alta" | "Media" | "Baja";

export const prioridadValida = (valor?: string | null): Prioridad =>
  valor === "Alta" || valor === "Baja" ? valor : "Media";

// Lee el mensaje de error que devuelve NestJS.
export const leerError = async (respuesta: Response) => {
  try {
    const datos = await respuesta.json();
    if (Array.isArray(datos.message)) return datos.message.join(", ");
    return datos.message || `Error ${respuesta.status}`;
  } catch {
    return `Error ${respuesta.status}`;
  }
};

export const formatearFecha = (fecha?: string | null) =>
  fecha
    ? new Date(fecha).toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Sin fecha";

export const nombreCultivo = (cultivo?: CultivoApi | null) =>
  cultivo
    ? `${cultivo.crop}${cultivo.variety ? ` (${cultivo.variety})` : ""}`
    : "Sin cultivo";

export const mensajeDeError = (error: unknown, porDefecto: string) =>
  error instanceof Error ? error.message : porDefecto;

// Convierte "latitud,longitud" en coordenadas para el mapa.
export function obtenerCoordenadas(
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
    Math.abs(latitud) > 90 ||
    Math.abs(longitud) > 180
  ) {
    return null;
  }

  return [latitud, longitud];
}
