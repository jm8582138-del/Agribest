import { useEffect, useState } from "react";
import { apiFetch } from "./api";
import { leerError, type ParcelaApi } from "./datos";
import type { Opcion } from "./components/ModalFormulario";

// Carga las parcelas (con productor y cultivos) para los formularios.
export function useParcelas() {
  const [parcelas, setParcelas] = useState<ParcelaApi[]>([]);

  useEffect(() => {
    let cancelado = false;

    apiFetch("parcels")
      .then(async (r) => {
        if (!r.ok) throw new Error(await leerError(r));
        return r.json();
      })
      .then((datos: ParcelaApi[]) => {
        if (!cancelado) setParcelas(datos);
      })
      .catch(() => undefined);

    return () => {
      cancelado = true;
    };
  }, []);

  const opcionesParcelas: Opcion[] = parcelas.map((p) => ({
    valor: String(p.id),
    texto: `${p.name}${p.producer ? ` · ${p.producer.name}` : ""}`,
  }));

  const opcionesCultivos = (parcelId: string): Opcion[] =>
    (parcelas.find((p) => String(p.id) === parcelId)?.plantings ?? []).map(
      (c) => ({
        valor: String(c.id),
        texto: `${c.crop}${c.variety ? ` (${c.variety})` : ""}`,
      })
    );

  return { parcelas, opcionesParcelas, opcionesCultivos };
}
