import { apiFetch } from "../api";

import { useState } from "react";

type Consulta = {
  id: number;
  titulo: string;
  descripcion: string;
  tipo: string;
};

type MensajeChat = {
  id: number;
  rol: "usuario" | "ia";
  texto: string;
};

type RespuestaIA = {
  modelo?: string;
  respuesta?: string;
  message?: string;
};

const consultas: Consulta[] = [
  {
    id: 1,
    titulo: "Salud del cultivo",
    descripcion: "Analiza el estado general de una parcela.",
    tipo: "Análisis",
  },
  {
    id: 2,
    titulo: "Necesidad de riego",
    descripcion: "Evalúa humedad y condiciones del cultivo.",
    tipo: "Riego",
  },
  {
    id: 3,
    titulo: "Riesgos actuales",
    descripcion: "Identifica situaciones que requieren revisión.",
    tipo: "Riesgo",
  },
  {
    id: 4,
    titulo: "Qué revisar hoy",
    descripcion: "Prioriza las actividades de campo.",
    tipo: "Operación",
  },
];

export default function AgriBestIAPage() {
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState<MensajeChat[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const enviarConsulta = async (texto: string) => {
    const pregunta = texto.trim();

    if (!pregunta || cargando) return;

    setMensaje("");
    setError("");
    setCargando(true);

    setMensajes((anteriores) => [
      ...anteriores,
      {
        id: Date.now(),
        rol: "usuario",
        texto: pregunta,
      },
    ]);

    try {
      const token = localStorage.getItem("agribest_token");

      // La petición pasa por Vite y llega al backend NestJS.
      const respuesta = await apiFetch("/ia/consultar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token
            ? { Authorization: `Bearer ${token}` }
            : {}),
        },
        body: JSON.stringify({
          prompt: `Eres AgriBest, un asistente especializado en agricultura.

Responde siempre en español, de manera clara, profesional y práctica.

Ayuda al usuario a comprender problemas agrícolas, cultivos, riego, humedad, nutrición vegetal, monitoreo y seguimiento de parcelas.

No inventes datos sobre parcelas que no se te hayan proporcionado.

Si necesitas información adicional para realizar un diagnóstico, solicita los datos correspondientes.

Consulta del usuario: ${pregunta}`,
        }),
      });

      const resultado = (await respuesta.json()) as RespuestaIA;

      if (!respuesta.ok) {
        const mensajeError = Array.isArray(resultado.message)
          ? resultado.message.join(", ")
          : resultado.message;

        throw new Error(
          mensajeError ||
            `Error del servidor (${respuesta.status}).`,
        );
      }

      if (
        typeof resultado.respuesta !== "string" ||
        !resultado.respuesta.trim()
      ) {
        throw new Error(
          "AgriBest IA no devolvió una respuesta válida.",
        );
      }

      setMensajes((anteriores) => [
        ...anteriores,
        {
          id: Date.now() + 1,
          rol: "ia",
          texto: resultado.respuesta!.trim(),
        },
      ]);
    } catch (error) {
      console.error("Error al consultar AgriBest IA:", error);

      setError(
        error instanceof Error
          ? error.message
          : "No se pudo conectar con AgriBest IA.",
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">

      {/* CABECERA */}
      <div>
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
          Herramienta de apoyo
        </p>

        <h1 className="mt-1 text-3xl font-black tracking-tight">
          🤖 AgriBest IA
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-white/40">
          Consulta información de tus parcelas y utiliza el
          copiloto como apoyo para el análisis y seguimiento
          agronómico.
        </p>
      </div>

      {/* ESTADO */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] px-5 py-4">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-lg">
          ✦
        </div>

        <div>
          <p className="text-xs font-black">
            Copiloto disponible
          </p>

          <p className="mt-1 text-[9px] text-white/30">
            Puedes consultar información de parcelas,
            cultivos, monitoreo y diagnósticos.
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${
            cargando ? "bg-yellow-400" : "bg-emerald-400"
          }`} />

          <span className="text-[9px] font-black text-emerald-300">
            {cargando ? "PROCESANDO" : "ACTIVO"}
          </span>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">

        {/* CHAT */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">

          {/* HEADER */}
          <div className="border-b border-white/[0.07] bg-gradient-to-r from-emerald-900/30 to-transparent p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
                🌿
              </div>

              <div>
                <h2 className="font-black">
                  Asistente agronómico
                </h2>

                <p className="mt-1 text-[9px] text-white/30">
                  Contexto actual: operación agrícola
                </p>
              </div>

            </div>
          </div>

          {/* CONVERSACIÓN */}
          <div className="min-h-[440px] max-h-[650px] overflow-y-auto p-5">

            {/* MENSAJE INICIAL */}
            <div className="flex gap-3">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-sm">
                ✦
              </div>

              <div className="max-w-2xl rounded-2xl rounded-tl-sm border border-white/[0.06] bg-white/[0.035] p-4">

                <p className="text-xs leading-5 text-white/60">
                  Hola. Soy el copiloto de AgriBest. Puedo
                  ayudarte a consultar el estado de tus
                  parcelas, interpretar indicadores y
                  organizar las actividades de seguimiento.
                </p>

                <p className="mt-3 text-[9px] text-white/25">
                  Para obtener mejores resultados, selecciona
                  primero una parcela o proporciona el contexto
                  de tu consulta.
                </p>

              </div>
            </div>

            {/* HISTORIAL */}
            {mensajes.map((item) => (

              <div
                key={item.id}
                className={`mt-5 flex ${
                  item.rol === "usuario"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {item.rol === "ia" && (
                  <div className="mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-sm">
                    ✦
                  </div>
                )}

                <div
                  className={`max-w-2xl whitespace-pre-wrap break-words rounded-2xl p-4 text-xs leading-5 ${
                    item.rol === "usuario"
                      ? "rounded-tr-sm bg-emerald-500 font-bold text-[#062118]"
                      : "rounded-tl-sm border border-white/[0.06] bg-white/[0.035] text-white/70"
                  }`}
                >
                  {item.texto}
                </div>

              </div>

            ))}

            {/* CARGA */}
            {cargando && (
              <div className="mt-5 flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/10">
                  ✦
                </div>

                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.035] px-4 py-3 text-xs text-emerald-300">
                  AgriBest está analizando tu consulta...
                </div>

              </div>
            )}

            {/* ERROR */}
            {error && (
              <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-300">
                {error}
              </div>
            )}

            {/* CONTEXTO */}
            {mensajes.length === 0 && (
              <div className="mt-8 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-4">

                <div className="flex gap-3">

                  <div className="text-lg">
                    💡
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/60">
                      Información de contexto
                    </p>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      La parcela San Miguel presenta actualmente
                      los indicadores más bajos de la operación.
                      Puedes iniciar un diagnóstico para revisar
                      la situación con mayor detalle.
                    </p>
                  </div>

                </div>
              </div>
            )}

          </div>

          {/* INPUT */}
          <div className="border-t border-white/[0.07] p-4">

            <div className="flex items-end gap-2">

              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault();
                    enviarConsulta(mensaje);
                  }
                }}
                placeholder="Escribe una consulta para AgriBest IA..."
                rows={2}
                disabled={cargando}
                className="min-h-[52px] flex-1 resize-none rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/30 disabled:opacity-50"
              />

              <button
                onClick={() => enviarConsulta(mensaje)}
                disabled={cargando || !mensaje.trim()}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-lg text-[#062118] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {cargando ? "…" : "↑"}
              </button>

            </div>

            <div className="mt-2 flex justify-between">

              <p className="text-[8px] text-white/20">
                AgriBest utiliza la información disponible en
                el expediente agrícola.
              </p>

              <span className="text-[8px] text-white/20">
                Enter para enviar
              </span>

            </div>
          </div>

        </div>

        {/* PANEL DERECHO */}
        <div className="space-y-5">

          {/* UNIDAD ACTIVA */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Unidad activa
                </p>

                <h3 className="mt-1 text-lg font-black">
                  San Miguel
                </h3>

                <p className="text-[9px] text-white/30">
                  José Hernández · Chile
                </p>
              </div>

              <span className="rounded-full bg-red-400/10 px-2.5 py-1 text-[8px] font-black text-red-300">
                ATENCIÓN
              </span>

            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">

              <div className="rounded-xl bg-white/[0.04] p-3">
                <p className="text-[8px] text-white/25">
                  NDVI
                </p>

                <p className="mt-1 text-sm font-black text-red-300">
                  0.43
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] p-3">
                <p className="text-[8px] text-white/25">
                  NDMI
                </p>

                <p className="mt-1 text-sm font-black text-yellow-300">
                  0.31
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] p-3">
                <p className="text-[8px] text-white/25">
                  Humedad
                </p>

                <p className="mt-1 text-sm font-black">
                  42%
                </p>
              </div>

            </div>
          </div>

          {/* CONSULTAS RÁPIDAS */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">

            <h3 className="font-black">
              Consultas rápidas
            </h3>

            <p className="mt-1 text-[10px] text-white/30">
              Acciones frecuentes del ingeniero
            </p>

            <div className="mt-4 space-y-2">

              {consultas.map((consulta) => (

                <button
                  key={consulta.id}
                  onClick={() =>
                    enviarConsulta(
                      `${consulta.titulo}. ${consulta.descripcion}`
                    )
                  }
                  disabled={cargando}
                  className="w-full rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3 text-left transition hover:border-emerald-400/20 hover:bg-emerald-400/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
                >

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">

                      {consulta.id === 1
                        ? "🌿"
                        : consulta.id === 2
                          ? "💧"
                          : consulta.id === 3
                            ? "⚠"
                            : "📋"}

                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="text-[10px] font-black">
                        {consulta.titulo}
                      </p>

                      <p className="mt-1 text-[8px] text-white/30">
                        {consulta.descripcion}
                      </p>

                    </div>

                    <span className="text-white/20">
                      →
                    </span>

                  </div>

                </button>

              ))}

            </div>
          </div>

          {/* CONTEXTO */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">

            <p className="text-[9px] font-black uppercase tracking-wider text-white/25">
              Fuentes disponibles
            </p>

            <div className="mt-4 space-y-3">

              {[
                ["Expediente agrícola", "Disponible"],
                ["Monitoreo satelital", "Disponible"],
                ["Historial de aplicaciones", "Disponible"],
                ["Bitácora de campo", "Disponible"],
                ["Clima", "Disponible"],
              ].map(([fuente, estado]) => (

                <div
                  key={fuente}
                  className="flex items-center justify-between"
                >

                  <span className="text-[9px] text-white/45">
                    {fuente}
                  </span>

                  <span className="flex items-center gap-1.5 text-[8px] font-black text-emerald-300">

                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                    {estado}

                  </span>

                </div>

              ))}

            </div>
          </div>

          {/* ACCESO DIAGNÓSTICO */}
          <button
            type="button"
            className="w-full rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5 text-left transition hover:border-emerald-400/20"
          >

            <p className="text-[9px] font-black uppercase tracking-wider text-emerald-300/50">
              Herramienta
            </p>

            <p className="mt-1 text-base font-black">
              Abrir diagnóstico integral →
            </p>

            <p className="mt-2 text-[9px] leading-4 text-white/30">
              Combina indicadores, evidencia visual e
              información del expediente.
            </p>

          </button>

        </div>
      </div>
    </div>
  );
}
