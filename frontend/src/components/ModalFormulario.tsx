import { useState, type FormEvent } from "react";

// Formulario genérico en ventana modal. Cada pantalla define sus campos
// y recibe los valores capturados en onGuardar.

export type Opcion = { valor: string; texto: string };

export type Campo = {
  nombre: string;
  etiqueta: string;
  tipo: "texto" | "area" | "select" | "fecha" | "numero" | "check";
  opciones?: Opcion[];
  requerido?: boolean;
  placeholder?: string;
  ayuda?: string;
};

export type Valores = Record<string, string | boolean>;

type Props = {
  titulo: string;
  subtitulo?: string;
  campos: Campo[];
  valoresIniciales: Valores;
  textoGuardar?: string;
  onCerrar: () => void;
  onGuardar: (valores: Valores) => Promise<void>;
  // Permite actualizar otros campos cuando cambia uno (ej. parcela → cultivo)
  alCambiar?: (nombre: string, valores: Valores) => Valores;
};

const claseCampo =
  "w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400";

export default function ModalFormulario({
  titulo,
  subtitulo,
  campos,
  valoresIniciales,
  textoGuardar = "Guardar",
  onCerrar,
  onGuardar,
  alCambiar,
}: Props) {
  const [valores, setValores] = useState<Valores>(valoresIniciales);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const cambiar = (nombre: string, valor: string | boolean) => {
    setValores((actuales) => {
      const nuevos = { ...actuales, [nombre]: valor };
      return alCambiar ? alCambiar(nombre, nuevos) : nuevos;
    });
  };

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const faltante = campos.find(
      (c) => c.requerido && c.tipo !== "check" && !String(valores[c.nombre] ?? "").trim()
    );

    if (faltante) {
      setError(`Completa el campo "${faltante.etiqueta}".`);
      return;
    }

    setGuardando(true);
    setError("");

    try {
      await onGuardar(valores);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#0b241c] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div>
            <h2 className="text-xl font-black text-white">{titulo}</h2>
            {subtitulo && (
              <p className="mt-1 text-xs text-white/40">{subtitulo}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onCerrar}
            className="rounded-xl bg-white/5 px-3 py-2 text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
          >
            ✕
          </button>
        </div>

        <form onSubmit={enviar} className="space-y-4 p-6">
          {campos.map((campo) => {
            const valor = valores[campo.nombre];

            if (campo.tipo === "check") {
              return (
                <label
                  key={campo.nombre}
                  className="flex items-center gap-2 text-xs text-white/70"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(valor)}
                    onChange={(e) => cambiar(campo.nombre, e.target.checked)}
                  />
                  {campo.etiqueta}
                </label>
              );
            }

            return (
              <label key={campo.nombre} className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  {campo.etiqueta}
                  {campo.requerido ? " *" : ""}
                </span>

                {campo.tipo === "select" ? (
                  <select
                    value={String(valor ?? "")}
                    onChange={(e) => cambiar(campo.nombre, e.target.value)}
                    className={claseCampo}
                  >
                    <option value="">Selecciona una opción</option>
                    {(campo.opciones ?? []).map((opcion) => (
                      <option key={opcion.valor} value={opcion.valor}>
                        {opcion.texto}
                      </option>
                    ))}
                  </select>
                ) : campo.tipo === "area" ? (
                  <textarea
                    rows={3}
                    placeholder={campo.placeholder}
                    value={String(valor ?? "")}
                    onChange={(e) => cambiar(campo.nombre, e.target.value)}
                    className={`${claseCampo} resize-none`}
                  />
                ) : (
                  <input
                    type={
                      campo.tipo === "fecha"
                        ? "date"
                        : campo.tipo === "numero"
                          ? "number"
                          : "text"
                    }
                    placeholder={campo.placeholder}
                    value={String(valor ?? "")}
                    onChange={(e) => cambiar(campo.nombre, e.target.value)}
                    className={claseCampo}
                  />
                )}

                {campo.ayuda && (
                  <span className="block text-[10px] text-yellow-300">
                    {campo.ayuda}
                  </span>
                )}
              </label>
            );
          })}

          {error && (
            <p className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 transition hover:bg-white/5"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={guardando}
              className="rounded-xl bg-emerald-500 px-6 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {guardando ? "Guardando..." : textoGuardar}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
