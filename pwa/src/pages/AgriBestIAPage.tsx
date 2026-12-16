import { useState } from "react";

type Consulta = {
  id: number;
  titulo: string;
  descripcion: string;
  tipo: string;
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
  const [consultaActiva, setConsultaActiva] = useState<
    string | null
  >(null);

  const enviarConsulta = (texto: string) => {
    if (!texto.trim()) return;

    setMensaje("");

    setConsultaActiva(texto);

    setTimeout(() => {
      setConsultaActiva(null);
    }, 500);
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
          <span className="h-2 w-2 rounded-full bg-emerald-400" />

          <span className="text-[9px] font-black text-emerald-300">
            ACTIVO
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

          {/* MENSAJE INICIAL */}
          <div className="min-h-[440px] p-5">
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

            {/* CONSULTA ACTIVA */}
            {consultaActiva && (
              <div className="mt-5 flex justify-end">
                <div className="max-w-md rounded-2xl rounded-tr-sm bg-emerald-500 px-4 py-3 text-xs font-bold text-[#062118]">
                  {consultaActiva}
                </div>
              </div>
            )}

            {/* INSIGHT */}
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
          </div>

          {/* INPUT */}
          <div className="border-t border-white/[0.07] p-4">
            <div className="flex items-end gap-2">
              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Escribe una consulta para AgriBest IA..."
                rows={2}
                className="min-h-[52px] flex-1 resize-none rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-emerald-400/30"
              />

              <button
                onClick={() => enviarConsulta(mensaje)}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-lg text-[#062118] transition hover:bg-emerald-400"
              >
                ↑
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

          {/* CONSULTAS */}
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
                    enviarConsulta(consulta.titulo)
                  }
                  className="w-full rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3 text-left transition hover:border-emerald-400/20 hover:bg-emerald-400/[0.04]"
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
          <button className="w-full rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5 text-left transition hover:border-emerald-400/20">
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