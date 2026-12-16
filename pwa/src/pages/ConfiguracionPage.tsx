import { useState } from "react";

export default function ConfiguracionPage() {
  const [notificaciones, setNotificaciones] = useState(true);
  const [alertasCriticas, setAlertasCriticas] = useState(true);
  const [resumenDiario, setResumenDiario] = useState(false);

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-8 text-white lg:px-8">
      {/* ENCABEZADO */}
      <div className="mb-7">
        <p className="text-[9px] font-black uppercase tracking-[0.22em] text-emerald-300/60">
          AgriBest · Sistema
        </p>

        <h1 className="mt-2 text-3xl font-black tracking-tight">
          Configuración
        </h1>

        <p className="mt-2 max-w-2xl text-sm font-medium text-white/45">
          Administra las preferencias generales de la plataforma,
          monitoreo y notificaciones.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          {/* PERFIL */}
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Perfil
            </p>

            <h2 className="mt-2 text-lg font-black">
              Información del usuario
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Nombre
                </label>

                <input
                  defaultValue="Ingeniero Agrónomo"
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/10 px-4 py-3 text-xs font-medium text-white/70 outline-none focus:border-emerald-400/40"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Correo
                </label>

                <input
                  defaultValue="ingeniero@agribest.mx"
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/10 px-4 py-3 text-xs font-medium text-white/70 outline-none focus:border-emerald-400/40"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Rol
                </label>

                <input
                  disabled
                  value="Ingeniero agrónomo"
                  readOnly
                  className="mt-2 w-full rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3 text-xs font-medium text-white/35 outline-none"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-white/25">
                  Zona de trabajo
                </label>

                <input
                  defaultValue="San Luis Potosí"
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/10 px-4 py-3 text-xs font-medium text-white/70 outline-none focus:border-emerald-400/40"
                />
              </div>
            </div>

            <button className="mt-5 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-black text-[#061b15] transition hover:bg-emerald-400">
              Guardar cambios
            </button>
          </section>

          {/* NOTIFICACIONES */}
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Notificaciones
            </p>

            <h2 className="mt-2 text-lg font-black">
              Preferencias de avisos
            </h2>

            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <div>
                  <p className="text-xs font-black text-white/75">
                    Notificaciones generales
                  </p>

                  <p className="mt-1 max-w-xl text-[10px] leading-5 text-white/30">
                    Recibir avisos relacionados con la operación de
                    AgriBest.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setNotificaciones(!notificaciones)
                  }
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    notificaciones
                      ? "bg-emerald-500"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notificaciones ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <div>
                  <p className="text-xs font-black text-white/75">
                    Alertas críticas
                  </p>

                  <p className="mt-1 max-w-xl text-[10px] leading-5 text-white/30">
                    Recibir avisos cuando una parcela requiera
                    atención prioritaria.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setAlertasCriticas(!alertasCriticas)
                  }
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    alertasCriticas
                      ? "bg-emerald-500"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      alertasCriticas ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                <div>
                  <p className="text-xs font-black text-white/75">
                    Resumen diario
                  </p>

                  <p className="mt-1 max-w-xl text-[10px] leading-5 text-white/30">
                    Recibir un resumen de las principales actividades
                    del día.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setResumenDiario(!resumenDiario)
                  }
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    resumenDiario
                      ? "bg-emerald-500"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      resumenDiario ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* MONITOREO */}
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
              Monitoreo
            </p>

            <h2 className="mt-2 text-lg font-black">
              Parámetros de seguimiento
            </h2>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.035] p-4">
                <p className="text-[8px] font-black uppercase text-white/25">
                  Frecuencia
                </p>

                <select className="mt-2 w-full bg-transparent text-xs font-bold text-white/65 outline-none">
                  <option className="bg-[#0b281f]">
                    Diario
                  </option>

                  <option className="bg-[#0b281f]">
                    Cada 3 días
                  </option>

                  <option className="bg-[#0b281f]">
                    Semanal
                  </option>
                </select>
              </div>

              <div className="rounded-2xl bg-white/[0.035] p-4">
                <p className="text-[8px] font-black uppercase text-white/25">
                  Indicador principal
                </p>

                <select className="mt-2 w-full bg-transparent text-xs font-bold text-white/65 outline-none">
                  <option className="bg-[#0b281f]">
                    NDVI
                  </option>

                  <option className="bg-[#0b281f]">
                    NDMI
                  </option>

                  <option className="bg-[#0b281f]">
                    Humedad
                  </option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* ESTADO DEL SISTEMA */}
        <aside className="h-fit rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
            Sistema
          </p>

          <h2 className="mt-2 text-lg font-black">
            Estado de AgriBest
          </h2>

          <div className="mt-5 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-emerald-400" />

              <div>
                <p className="text-xs font-black text-emerald-300">
                  Sistema operativo
                </p>

                <p className="mt-1 text-[10px] text-white/30">
                  Los servicios principales están disponibles.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {[
              ["Base de datos", "Operativa"],
              ["Monitoreo", "Activo"],
              ["Alertas", "Activo"],
              ["AgriBest IA", "Disponible"],
            ].map(([nombre, estado]) => (
              <div
                key={nombre}
                className="flex items-center justify-between rounded-xl bg-white/[0.035] p-3"
              >
                <span className="text-[10px] font-bold text-white/40">
                  {nombre}
                </span>

                <span className="text-[9px] font-black text-emerald-300">
                  {estado}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/[0.06] bg-black/10 p-4">
            <p className="text-[8px] font-black uppercase tracking-wider text-white/25">
              Versión
            </p>

            <p className="mt-1 text-xs font-black text-white/65">
              AgriBest 1.0 MVP
            </p>

            <p className="mt-1 text-[9px] text-white/25">
              Plataforma de inteligencia agrícola
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}