import { useState, type FormEvent } from "react";

type Diagnostico = {
  id: number;
  parcela: string;
  productor: string;
  cultivo: string;
  problema: string;
  severidad: "Baja" | "Media" | "Alta";
  confianza: number;
  fecha: string;
  estado: "Nuevo" | "En revisión" | "Atendido";
};

type FormularioDiagnostico = {
  parcela: string;
  productor: string;
  cultivo: string;
  problema: string;
  severidad: "Baja" | "Media" | "Alta";
};

const datosIniciales: Diagnostico[] = [
  {
    id: 1,
    parcela: "San Miguel",
    productor: "José Hernández",
    cultivo: "Chile",
    problema: "Estrés hídrico",
    severidad: "Alta",
    confianza: 91,
    fecha: "Hoy, 08:20",
    estado: "Nuevo",
  },
  {
    id: 2,
    parcela: "Santa Elena",
    productor: "Roberto López",
    cultivo: "Maíz",
    problema: "Posible deficiencia de nitrógeno",
    severidad: "Media",
    confianza: 84,
    fecha: "Hoy, 07:45",
    estado: "En revisión",
  },
  {
    id: 3,
    parcela: "El Rosario",
    productor: "María González",
    cultivo: "Maíz",
    problema: "Variación de vigor",
    severidad: "Baja",
    confianza: 78,
    fecha: "Ayer, 16:30",
    estado: "Atendido",
  },
  {
    id: 4,
    parcela: "La Palma",
    productor: "Carlos Ramírez",
    cultivo: "Maíz",
    problema: "Zona de humedad irregular",
    severidad: "Media",
    confianza: 82,
    fecha: "Ayer, 14:10",
    estado: "En revisión",
  },
];

const formularioVacio: FormularioDiagnostico = {
  parcela: "",
  productor: "",
  cultivo: "",
  problema: "",
  severidad: "Media",
};

export default function DiagnosticoPage() {
  const [diagnosticos, setDiagnosticos] =
    useState<Diagnostico[]>(datosIniciales);

  const [diagnosticoActivo, setDiagnosticoActivo] =
    useState<Diagnostico | null>(datosIniciales[0]);

  const [filtro, setFiltro] = useState("Todos");
  const [modalEditar, setModalEditar] = useState(false);
  const [modalNuevo, setModalNuevo] = useState(false);

  const [formulario, setFormulario] =
    useState<FormularioDiagnostico>(formularioVacio);

  const [mensaje, setMensaje] = useState("");

  const diagnosticosFiltrados =
    filtro === "Todos"
      ? diagnosticos
      : diagnosticos.filter(
          (diagnostico) => diagnostico.estado === filtro
        );

  const totalAltos = diagnosticos.filter(
    (d) => d.severidad === "Alta" && d.estado !== "Atendido"
  ).length;

  const totalRevision = diagnosticos.filter(
    (d) => d.estado === "En revisión"
  ).length;

  const confianzaPromedio =
    diagnosticos.length > 0
      ? Math.round(
          diagnosticos.reduce(
            (total, d) => total + d.confianza,
            0
          ) / diagnosticos.length
        )
      : 0;

  const colorSeveridad = (
    severidad: Diagnostico["severidad"]
  ) => {
    if (severidad === "Alta") {
      return "bg-red-400/10 text-red-300";
    }

    if (severidad === "Media") {
      return "bg-yellow-400/10 text-yellow-300";
    }

    return "bg-emerald-400/10 text-emerald-300";
  };

  // ABRIR FORMULARIO NUEVO
  const abrirNuevoDiagnostico = () => {
    setFormulario(formularioVacio);
    setMensaje("");
    setModalNuevo(true);
  };

  // ABRIR VENTANA DE EDICIÓN
  const abrirEdicion = () => {
    if (!diagnosticoActivo) return;

    setFormulario({
      parcela: diagnosticoActivo.parcela,
      productor: diagnosticoActivo.productor,
      cultivo: diagnosticoActivo.cultivo,
      problema: diagnosticoActivo.problema,
      severidad: diagnosticoActivo.severidad,
    });

    setMensaje("");
    setModalEditar(true);
  };

  // ACTUALIZAR CAMPO DEL FORMULARIO
  const cambiarCampo = (
    campo: keyof FormularioDiagnostico,
    valor: string
  ) => {
    setFormulario((actual) => ({
      ...actual,
      [campo]: valor,
    }));
  };

  // GUARDAR CAMBIOS DE EDICIÓN
  const guardarEdicion = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!diagnosticoActivo) return;

    const actualizado: Diagnostico = {
      ...diagnosticoActivo,
      parcela: formulario.parcela.trim(),
      productor: formulario.productor.trim(),
      cultivo: formulario.cultivo.trim(),
      problema: formulario.problema.trim(),
      severidad: formulario.severidad,
    };

    setDiagnosticos((actuales) =>
      actuales.map((d) =>
        d.id === actualizado.id ? actualizado : d
      )
    );

    setDiagnosticoActivo(actualizado);
    setModalEditar(false);
    setMensaje("Los cambios del diagnóstico se guardaron correctamente.");
  };

  // ELIMINAR DIAGNÓSTICO
  const eliminarDiagnostico = () => {
    if (!diagnosticoActivo) return;

    const confirmar = window.confirm(
      `¿Estás seguro de eliminar el diagnóstico "${diagnosticoActivo.problema}" de la parcela "${diagnosticoActivo.parcela}"?\n\nEsta acción no se puede deshacer.`
    );

    if (!confirmar) return;

    const restantes = diagnosticos.filter(
      (d) => d.id !== diagnosticoActivo.id
    );

    setDiagnosticos(restantes);

    const siguiente = restantes[0] ?? null;
    setDiagnosticoActivo(siguiente);

    setFiltro("Todos");
    setMensaje("El diagnóstico fue eliminado correctamente.");
  };

  // CAMBIAR ESTADO
  const marcarAtendido = () => {
    if (!diagnosticoActivo) return;

    const actualizado = {
      ...diagnosticoActivo,
      estado: "Atendido" as const,
    };

    setDiagnosticos((actuales) =>
      actuales.map((d) =>
        d.id === actualizado.id ? actualizado : d
      )
    );

    setDiagnosticoActivo(actualizado);
    setMensaje("Diagnóstico marcado como atendido.");
  };

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">

      {/* CABECERA */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
            Análisis agronómico
          </p>

          <h1 className="mt-1 text-3xl font-black tracking-tight">
            🔎 Diagnóstico
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-white/40">
            Analiza problemas detectados en campo y consulta
            evidencias para apoyar la toma de decisiones
            agronómicas.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
          onClick={abrirNuevoDiagnostico}
        >
          + Nuevo diagnóstico
        </button>
      </div>

      {/* INDICADORES */}
      <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Diagnósticos
          </p>
          <p className="mt-2 text-3xl font-black">
            {diagnosticos.length}
          </p>
          <p className="mt-1 text-[9px] text-white/30">
            Registrados
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/10 bg-red-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Alta prioridad
          </p>
          <p className="mt-2 text-3xl font-black text-red-300">
            {totalAltos}
          </p>
          <p className="mt-1 text-[9px] text-red-300">
            Revisión requerida
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/10 bg-yellow-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            En revisión
          </p>
          <p className="mt-2 text-3xl font-black text-yellow-300">
            {totalRevision}
          </p>
          <p className="mt-1 text-[9px] text-yellow-300">
            Casos activos
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.035] p-5">
          <p className="text-[9px] font-black uppercase tracking-wider text-white/30">
            Confianza promedio
          </p>
          <p className="mt-2 text-3xl font-black text-emerald-300">
            {confianzaPromedio}%
          </p>
          <p className="mt-1 text-[9px] text-emerald-300">
            Evidencia disponible
          </p>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[370px_minmax(0,1fr)]">

        {/* LISTA DE DIAGNÓSTICOS */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="font-black">
              Diagnósticos recientes
            </h2>
            <p className="mt-1 text-[10px] text-white/30">
              Selecciona un caso para consultar sus detalles
            </p>
          </div>

          <div className="border-b border-white/[0.05] p-3">
            <div className="flex gap-2 overflow-x-auto">
              {["Todos", "Nuevo", "En revisión", "Atendido"].map(
                (estado) => (
                  <button
                    key={estado}
                    type="button"
                    onClick={() => setFiltro(estado)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-black ${
                      filtro === estado
                        ? "bg-emerald-500 text-[#062118]"
                        : "bg-white/[0.04] text-white/35"
                    }`}
                  >
                    {estado}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto p-3">
            {diagnosticosFiltrados.map((diagnostico) => (
              <button
                key={diagnostico.id}
                type="button"
                onClick={() => {
                  setDiagnosticoActivo(diagnostico);
                  setMensaje("");
                }}
                className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
                  diagnosticoActivo?.id === diagnostico.id
                    ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                    : "border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorSeveridad(
                      diagnostico.severidad
                    )}`}
                  >
                    ⚠
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-black">
                        {diagnostico.problema}
                      </p>

                      <span
                        className={`rounded-full px-2 py-1 text-[7px] font-black ${colorSeveridad(
                          diagnostico.severidad
                        )}`}
                      >
                        {diagnostico.severidad}
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] text-white/35">
                      {diagnostico.parcela} · {diagnostico.cultivo}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[8px] text-white/25">
                        {diagnostico.fecha}
                      </span>
                      <span className="text-[8px] font-black text-emerald-300">
                        {diagnostico.confianza}% confianza
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {diagnosticosFiltrados.length === 0 && (
              <p className="p-5 text-center text-xs text-white/40">
                No hay diagnósticos en esta categoría.
              </p>
            )}
          </div>
        </div>

        {/* DETALLE DEL DIAGNÓSTICO */}
        <div className="space-y-5">
          {diagnosticoActivo ? (
            <>
              <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
                <div className="border-b border-white/[0.07] bg-gradient-to-r from-emerald-900/30 to-transparent p-5">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                        Resultado del análisis
                      </p>

                      <h2 className="mt-2 text-2xl font-black">
                        {diagnosticoActivo.problema}
                      </h2>

                      <p className="mt-1 text-xs text-white/35">
                        {diagnosticoActivo.parcela} · {diagnosticoActivo.productor}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-[9px] font-black ${colorSeveridad(
                        diagnosticoActivo.severidad
                      )}`}
                    >
                      Prioridad {diagnosticoActivo.severidad}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Cultivo
                    </p>
                    <p className="mt-2 text-sm font-black">
                      {diagnosticoActivo.cultivo}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Confianza
                    </p>
                    <p className="mt-2 text-sm font-black text-emerald-300">
                      {diagnosticoActivo.confianza}%
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                    <p className="text-[8px] uppercase tracking-wider text-white/25">
                      Estado
                    </p>
                    <p className="mt-2 text-sm font-black">
                      {diagnosticoActivo.estado}
                    </p>
                  </div>
                </div>
              </div>

              {/* EVIDENCIA VISUAL E INDICADORES */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
                  <div className="border-b border-white/[0.07] px-5 py-4">
                    <h3 className="font-black">Evidencia visual</h3>
                    <p className="mt-1 text-[10px] text-white/30">
                      Imagen de referencia de la parcela
                    </p>
                  </div>

                  <div className="relative m-4 flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#315c34] via-[#58763b] to-[#203f2a]">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute left-[10%] top-[10%] h-24 w-40 rotate-6 rounded-[50%] border-2 border-white/30" />
                      <div className="absolute right-[5%] top-[30%] h-32 w-48 -rotate-12 rounded-[50%] border-2 border-white/20" />
                      <div className="absolute bottom-[5%] left-[25%] h-28 w-56 rotate-3 rounded-[50%] border-2 border-white/20" />
                    </div>

                    <div className="relative text-center">
                      <div className="text-5xl">🌶️</div>
                      <p className="mt-3 text-xs font-black">
                        Evidencia de campo
                      </p>
                      <p className="mt-1 text-[9px] text-white/50">
                        Análisis visual pendiente de validación
                      </p>
                    </div>

                    <span className="absolute bottom-3 right-3 rounded-lg bg-black/30 px-2 py-1 text-[8px] font-bold text-white/60">
                      Campo · {diagnosticoActivo.fecha}
                    </span>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5">
                  <h3 className="font-black">
                    Indicadores relacionados
                  </h3>
                  <p className="mt-1 text-[10px] text-white/30">
                    Variables utilizadas en el análisis
                  </p>

                  <div className="mt-5 space-y-4">
                    {[
                      ["NDVI", "0.43", "↓ Bajo", "bg-red-400", "43%"],
                      ["NDMI", "0.31", "↓ Bajo", "bg-red-400", "31%"],
                      ["Humedad", "42%", "↓ Insuficiente", "bg-yellow-400", "42%"],
                      ["Temperatura", "31°C", "↑ Elevada", "bg-orange-400", "72%"],
                    ].map(([nombre, valor, estado, color, width]) => (
                      <div key={nombre}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[9px] font-black">{nombre}</p>
                            <p className="text-[8px] text-white/25">{estado}</p>
                          </div>
                          <span className="text-xs font-black">{valor}</span>
                        </div>

                        <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                          <div
                            className={`h-full rounded-full ${color}`}
                            style={{ width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* INTERPRETACIÓN */}
              <div className="rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
                    ✦
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                      Análisis agronómico
                    </p>

                    <h3 className="mt-1 text-base font-black">
                      Interpretación preliminar
                    </h3>

                    <p className="mt-2 max-w-3xl text-xs leading-5 text-white/40">
                      Los indicadores disponibles muestran una condición
                      que requiere revisión en campo. La combinación de
                      baja humedad y valores reducidos de NDVI y NDMI
                      puede estar relacionada con estrés del cultivo.
                    </p>
                  </div>
                </div>
              </div>

              {/* ACCIONES */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={marcarAtendido}
                  className="rounded-2xl bg-emerald-500 px-4 py-4 text-[10px] font-black text-[#062118] transition hover:bg-emerald-400"
                >
                  ✓ Marcar como atendido
                </button>

                <button
                  type="button"
                  onClick={abrirEdicion}
                  className="rounded-2xl border border-blue-400/20 bg-blue-500/10 px-4 py-4 text-[10px] font-black text-blue-300 transition hover:bg-blue-500/20"
                >
                  ✎ Editar diagnóstico
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setMensaje("La creación de recomendaciones se conectará con el módulo correspondiente.")
                  }
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-4 text-[10px] font-black text-white/60 transition hover:bg-white/[0.07] hover:text-white"
                >
                  📋 Crear recomendación
                </button>

                <button
                  type="button"
                  onClick={eliminarDiagnostico}
                  className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-4 text-[10px] font-black text-red-300 transition hover:bg-red-500/20"
                >
                  🗑 Eliminar diagnóstico
                </button>
              </div>
            </>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.035] p-8 text-center">
              <span className="text-5xl">🔎</span>
              <h2 className="mt-4 text-lg font-black">
                No hay diagnósticos registrados
              </h2>
              <p className="mt-2 text-xs text-white/40">
                No existen diagnósticos para mostrar.
              </p>
            </div>
          )}

          {mensaje && (
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              {mensaje}
            </div>
          )}
        </div>
      </div>

      {/* MODAL PARA NUEVO DIAGNÓSTICO */}
      {modalNuevo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#0b241c] shadow-2xl">

            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-emerald-300">
                  Registro agronómico
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Nuevo diagnóstico
                </h2>

                <p className="mt-1 text-xs text-white/40">
                  Completa la información del problema detectado.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalNuevo(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5 p-6"
            >
              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Nombre de la parcela
                </span>

                <input
                  type="text"
                  placeholder="Ej. San Miguel"
                  value={formulario.parcela}
                  onChange={(e) => cambiarCampo("parcela", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Productor
                </span>

                <input
                  type="text"
                  placeholder="Nombre del productor"
                  value={formulario.productor}
                  onChange={(e) => cambiarCampo("productor", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Cultivo
                </span>

                <input
                  type="text"
                  placeholder="Ej. Maíz, Chile, Tomate"
                  value={formulario.cultivo}
                  onChange={(e) => cambiarCampo("cultivo", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Problema detectado
                </span>

                <textarea
                  rows={3}
                  placeholder="Describe el problema observado en el cultivo..."
                  value={formulario.problema}
                  onChange={(e) => cambiarCampo("problema", e.target.value)}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Prioridad del diagnóstico
                </span>

                <select
                  value={formulario.severidad}
                  onChange={(e) => cambiarCampo("severidad", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                >
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                </select>
              </label>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalNuevo(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 transition hover:bg-white/5"
                >
                  Cerrar formulario
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-6 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400"
                >
                  Formulario de diagnóstico
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PARA EDITAR */}
      {modalEditar && diagnosticoActivo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-blue-400/20 bg-[#0b241c] shadow-2xl">

            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-blue-300">
                  Administración de diagnóstico
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Editar diagnóstico
                </h2>

                <p className="mt-1 text-xs text-white/40">
                  Corrige la información que necesites.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalEditar(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-white/70 transition hover:bg-red-500/20 hover:text-red-300"
              >
                ✕
              </button>
            </div>

            <form onSubmit={guardarEdicion} className="space-y-5 p-6">

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Nombre de la parcela
                </span>

                <input
                  value={formulario.parcela}
                  onChange={(e) => cambiarCampo("parcela", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Productor
                </span>

                <input
                  value={formulario.productor}
                  onChange={(e) => cambiarCampo("productor", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Cultivo
                </span>

                <input
                  value={formulario.cultivo}
                  onChange={(e) => cambiarCampo("cultivo", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Problema detectado
                </span>

                <input
                  value={formulario.problema}
                  onChange={(e) => cambiarCampo("problema", e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold text-white/70">
                  Prioridad
                </span>

                <select
                  value={formulario.severidad}
                  onChange={(e) => cambiarCampo("severidad", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061b15] px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
                >
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                </select>
              </label>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalEditar(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white/60 transition hover:bg-white/5"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-500 px-6 py-3 text-xs font-black text-white transition hover:bg-blue-400"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}