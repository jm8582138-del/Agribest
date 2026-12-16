import { apiFetch } from "../api";

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";

type ApiProductor = {
  id: number;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdAt?: string;
};

type ApiParcela = {
  id: number;
  name: string;
  area?: number | null;
  location?: string | null;
  producerId: number;
};

type ApiCultivo = {
  id: number;
  crop: string;
  parcelId: number;
};

type ContactoOdoo = {
  id: number;
  name: string;
  email: string | false;
  phone: string | false;
};

type RespuestaContactosOdoo = {
  status: number;
  data: ContactoOdoo[];
};

type Productor = {
  id: number;
  nombre: string;
  iniciales: string;
  ubicacion: string;
  telefono: string;
  email: string;
  parcelas: number;
  hectareas: number;
  cultivos: string[];
  estado: "Con parcelas" | "Sin parcelas";
};

function Icon({
  children,
  size = 20,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <span
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );
}

function obtenerIniciales(nombre: string) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

export default function ProductoresPage() {
  const navigate = useNavigate();

  const [productoresApi, setProductoresApi] = useState<ApiProductor[]>([]);
  const [parcelasApi, setParcelasApi] = useState<ApiParcela[]>([]);
  const [cultivosApi, setCultivosApi] = useState<ApiCultivo[]>([]);

  const [vista, setVista] = useState<"agribest" | "odoo">("agribest");

  const [contactosOdoo, setContactosOdoo] = useState<ContactoOdoo[]>([]);
  const [cargandoOdoo, setCargandoOdoo] = useState(false);
  const [errorOdoo, setErrorOdoo] = useState("");
  const [busquedaOdoo, setBusquedaOdoo] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [nombreNuevo, setNombreNuevo] = useState("");
  const [telefonoNuevo, setTelefonoNuevo] = useState("");
  const [correoNuevo, setCorreoNuevo] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setError("");

    try {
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
          "No se pudieron consultar todos los datos del servidor.",
        );
      }

      const [productores, parcelas, cultivos] = await Promise.all([
        respuestaProductores.json(),
        respuestaParcelas.json(),
        respuestaCultivos.json(),
      ]);

      setProductoresApi(productores);
      setParcelasApi(parcelas);
      setCultivosApi(cultivos);
    } catch (error) {
      console.error("Error al cargar productores:", error);

      setError(
        "No pudimos conectar con el backend. Verifica que NestJS esté funcionando y que Vite tenga configurado el proxy /api.",
      );
    } finally {
      setCargando(false);
    }
  }

  async function cargarContactosOdoo() {
    setCargandoOdoo(true);
    setErrorOdoo("");

    try {
      const respuesta = await apiFetch("/odoo/contacts");

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      const resultado: RespuestaContactosOdoo = await respuesta.json();

      if (resultado.status < 200 || resultado.status >= 300) {
        throw new Error(`Odoo respondió con estado ${resultado.status}`);
      }

      setContactosOdoo(
        Array.isArray(resultado.data) ? resultado.data : [],
      );
    } catch (error) {
      console.error("Error al cargar contactos de Odoo:", error);

      setErrorOdoo(
        error instanceof Error
          ? error.message
          : "No se pudieron consultar los contactos de Odoo.",
      );
    } finally {
      setCargandoOdoo(false);
    }
  }

  useEffect(() => {
    void cargarDatos();
  }, []);

  const productores: Productor[] = useMemo(() => {
    return productoresApi.map((productor) => {
      const parcelasProductor = parcelasApi.filter(
        (parcela) => parcela.producerId === productor.id,
      );

      const idsParcelas = parcelasProductor.map((parcela) => parcela.id);

      const cultivosProductor = [
        ...new Set(
          cultivosApi
            .filter((cultivo) => idsParcelas.includes(cultivo.parcelId))
            .map((cultivo) => cultivo.crop)
            .filter(Boolean),
        ),
      ];

      const ubicaciones = [
        ...new Set(
          parcelasProductor
            .map((parcela) => parcela.location?.trim())
            .filter((ubicacion): ubicacion is string => Boolean(ubicacion)),
        ),
      ];

      const superficie = parcelasProductor.reduce(
        (total, parcela) => total + Number(parcela.area ?? 0),
        0,
      );

      return {
        id: productor.id,
        nombre: productor.name,
        iniciales: obtenerIniciales(productor.name),
        ubicacion:
          ubicaciones.join(", ") ||
          (parcelasProductor.length
            ? "Ubicación no especificada"
            : "Sin parcelas registradas"),
        telefono: productor.phone || "Sin teléfono",
        email: productor.email || "",
        parcelas: parcelasProductor.length,
        hectareas: superficie,
        cultivos: cultivosProductor,
        estado: parcelasProductor.length ? "Con parcelas" : "Sin parcelas",
      };
    });
  }, [productoresApi, parcelasApi, cultivosApi]);

  const productoresFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return productores.filter((productor) => {
      const coincideBusqueda =
        productor.nombre.toLowerCase().includes(texto) ||
        productor.ubicacion.toLowerCase().includes(texto) ||
        productor.telefono.toLowerCase().includes(texto) ||
        productor.email.toLowerCase().includes(texto) ||
        productor.cultivos.some((cultivo) =>
          cultivo.toLowerCase().includes(texto),
        );

      const coincideEstado =
        filtroEstado === "Todos" || productor.estado === filtroEstado;

      return coincideBusqueda && coincideEstado;
    });
  }, [productores, busqueda, filtroEstado]);

  const contactosOdooFiltrados = useMemo(() => {
    const texto = busquedaOdoo.trim().toLowerCase();

    return contactosOdoo.filter((contacto) => {
      const nombre = contacto.name || "";
      const correo =
        typeof contacto.email === "string" ? contacto.email : "";
      const telefono =
        typeof contacto.phone === "string" ? contacto.phone : "";

      return (
        String(contacto.id).includes(texto) ||
        nombre.toLowerCase().includes(texto) ||
        correo.toLowerCase().includes(texto) ||
        telefono.toLowerCase().includes(texto)
      );
    });
  }, [contactosOdoo, busquedaOdoo]);

  const hectareas = productores.reduce(
    (total, productor) => total + productor.hectareas,
    0,
  );

  const totalParcelas = parcelasApi.length;

  const conParcelas = productores.filter(
    (productor) => productor.parcelas > 0,
  ).length;

  const distribucionCultivos = useMemo(() => {
    const conteo = new Map<string, number>();

    cultivosApi.forEach((cultivo) => {
      if (cultivo.crop) {
        conteo.set(cultivo.crop, (conteo.get(cultivo.crop) ?? 0) + 1);
      }
    });

    const total = [...conteo.values()].reduce(
      (suma, cantidad) => suma + cantidad,
      0,
    );

    return [...conteo.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([nombre, cantidad], indice) => ({
        nombre,
        cantidad,
        porcentaje: total ? Math.round((cantidad / total) * 100) : 0,
        color: [
          "bg-emerald-500",
          "bg-lime-400",
          "bg-yellow-400",
          "bg-orange-400",
          "bg-red-400",
        ][indice],
      }));
  }, [cultivosApi]);

  async function crearProductor(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorFormulario("");

    if (!nombreNuevo.trim()) {
      setErrorFormulario("Escribe el nombre del productor.");
      return;
    }

    setGuardando(true);

    try {
      const respuesta = await apiFetch("/producers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nombreNuevo.trim(),
          phone: telefonoNuevo.trim() || undefined,
          email: correoNuevo.trim() || undefined,
        }),
      });

      if (!respuesta.ok) {
        throw new Error("El servidor no pudo registrar al productor.");
      }

      setNombreNuevo("");
      setTelefonoNuevo("");
      setCorreoNuevo("");
      setModalAbierto(false);

      await cargarDatos();
    } catch (error) {
      console.error("Error al crear productor:", error);

      setErrorFormulario(
        "No se pudo guardar el productor. Revisa la conexión con el backend.",
      );
    } finally {
      setGuardando(false);
    }
  }

  function exportarCSV() {
    const encabezados = [
      "ID",
      "Nombre",
      "Telefono",
      "Correo",
      "Ubicacion",
      "Parcelas",
      "Superficie (ha)",
      "Cultivos",
      "Estado de parcelas",
    ];

    const filas = productoresFiltrados.map((productor) => [
      productor.id,
      productor.nombre,
      productor.telefono,
      productor.email,
      productor.ubicacion,
      productor.parcelas,
      productor.hectareas.toFixed(2),
      productor.cultivos.join(", "),
      productor.estado,
    ]);

    const escapar = (valor: string | number) =>
      `"${String(valor).replace(/"/g, '""')}"`;

    const contenido = [encabezados, ...filas]
      .map((fila) => fila.map(escapar).join(","))
      .join("\r\n");

    const archivo = new Blob(["\uFEFF" + contenido], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(archivo);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = "agribest-productores.csv";
    enlace.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#061b15] px-5 py-6 text-white lg:px-8 lg:py-7">
      {/* ENCABEZADO */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-xl">
              👨‍🌾
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/50">
                Gestión de productores
              </p>

              <h1 className="mt-1 text-2xl font-black tracking-tight lg:text-3xl">
                Productores
              </h1>
            </div>
          </div>

          <p className="mt-3 max-w-2xl text-sm text-white/40">
            Consulta y administra productores de AgriBest y contactos
            empresariales de Odoo.
          </p>
        </div>

        {vista === "agribest" && (
          <button
            type="button"
            onClick={() => {
              setErrorFormulario("");
              setModalAbierto(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
          >
            <span className="text-base">+</span>
            Nuevo productor
          </button>
        )}
      </div>

      {/* PESTAÑAS */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setVista("agribest")}
          className={`rounded-xl px-5 py-3 text-xs font-black transition ${
            vista === "agribest"
              ? "bg-emerald-500 text-[#062118]"
              : "border border-white/10 bg-white/[0.04] text-white/60 hover:bg-white/[0.08]"
          }`}
        >
          Productores AgriBest
        </button>

        <button
          type="button"
          onClick={() => {
            setVista("odoo");

            if (!cargandoOdoo) {
              void cargarContactosOdoo();
            }
          }}
          className={`rounded-xl px-5 py-3 text-xs font-black transition ${
            vista === "odoo"
              ? "bg-purple-500 text-white"
              : "border border-white/10 bg-white/[0.04] text-white/60 hover:bg-white/[0.08]"
          }`}
        >
          Contactos de Odoo
        </button>
      </div>

      {/* VISTA ODOO */}
      {vista === "odoo" && (
        <section className="mt-6 overflow-hidden rounded-3xl border border-purple-400/20 bg-white/[0.035]">
          <div className="border-b border-white/[0.08] p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-400" />

                  <h2 className="text-lg font-black">
                    Contactos empresariales de Odoo
                  </h2>
                </div>

                <p className="mt-2 text-xs text-white/40">
                  Datos obtenidos desde Odoo a través del backend seguro de
                  AgriBest.
                </p>
              </div>

              <button
                type="button"
                onClick={() => void cargarContactosOdoo()}
                disabled={cargandoOdoo}
                className="rounded-xl bg-purple-500 px-4 py-3 text-xs font-black text-white transition hover:bg-purple-400 disabled:opacity-50"
              >
                {cargandoOdoo ? "Consultando..." : "Actualizar contactos ↻"}
              </button>
            </div>

            <input
              value={busquedaOdoo}
              onChange={(evento) => setBusquedaOdoo(evento.target.value)}
              placeholder="Buscar por nombre, correo, teléfono o ID..."
              className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-white outline-none placeholder:text-white/30 focus:border-purple-400/50"
            />

            {!cargandoOdoo && !errorOdoo && (
              <p className="mt-3 text-xs text-white/45">
                {contactosOdooFiltrados.length} contactos en los resultados
                cargados.
              </p>
            )}
          </div>

          {errorOdoo && (
            <div className="m-5 rounded-xl border border-red-400/20 bg-red-400/[0.08] p-4">
              <p className="text-sm font-bold text-red-300">
                No se pudieron cargar los contactos
              </p>

              <p className="mt-2 break-words text-xs text-red-200">
                {errorOdoo}
              </p>

              <button
                type="button"
                onClick={() => void cargarContactosOdoo()}
                className="mt-3 rounded-lg bg-red-400/10 px-3 py-2 text-xs font-bold text-red-200"
              >
                Reintentar
              </button>
            </div>
          )}

          {cargandoOdoo && (
            <div className="px-6 py-16 text-center">
              <p className="text-sm font-bold text-purple-300">
                Consultando contactos de Odoo...
              </p>

              <p className="mt-2 text-xs text-white/35">
                Espera mientras el backend consulta la API empresarial.
              </p>
            </div>
          )}

          {!cargandoOdoo && !errorOdoo && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-white/[0.035]">
                  <tr>
                    {["ID Odoo", "Nombre", "Correo electrónico", "Teléfono"].map(
                      (titulo) => (
                        <th
                          key={titulo}
                          className="px-5 py-4 text-[9px] font-black uppercase tracking-wider text-white/40"
                        >
                          {titulo}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>

                <tbody>
                  {contactosOdooFiltrados.map((contacto) => (
                    <tr
                      key={contacto.id}
                      className="border-t border-white/[0.06] transition hover:bg-purple-400/[0.04]"
                    >
                      <td className="px-5 py-4 text-xs font-bold text-purple-300">
                        {contacto.id}
                      </td>

                      <td className="px-5 py-4 text-xs font-bold text-white">
                        {contacto.name || "Sin nombre"}
                      </td>

                      <td className="px-5 py-4 text-xs text-white/60">
                        {typeof contacto.email === "string" && contacto.email
                          ? contacto.email
                          : "Sin correo"}
                      </td>

                      <td className="px-5 py-4 text-xs text-white/60">
                        {typeof contacto.phone === "string" && contacto.phone
                          ? contacto.phone
                          : "Sin teléfono"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {contactosOdooFiltrados.length === 0 && (
                <div className="px-6 py-16 text-center">
                  <p className="text-3xl">🔎</p>

                  <p className="mt-3 text-sm font-bold text-white/60">
                    No encontramos contactos
                  </p>

                  <p className="mt-2 text-xs text-white/35">
                    Prueba con otro nombre, correo, teléfono o identificador.
                  </p>
                </div>
              )}

              <div className="border-t border-white/[0.06] px-5 py-4">
                <p className="text-[10px] leading-5 text-white/35">
                  La API de Odoo actualmente entrega un máximo de cinco
                  contactos por consulta. Esta pantalla muestra los resultados
                  recibidos y no modifica los datos de Odoo ni PostgreSQL.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* VISTA AGRIBEST */}
      {vista === "agribest" && (
        <>
          {error && (
            <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-400/[0.08] p-4">
              <p className="text-sm font-bold text-red-300">{error}</p>

              <button
                type="button"
                onClick={() => void cargarDatos()}
                className="mt-3 rounded-lg bg-red-400/10 px-3 py-2 text-xs font-bold text-red-200 hover:bg-red-400/20"
              >
                Reintentar conexión
              </button>
            </div>
          )}

          {/* INDICADORES */}
          <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Icon size={18}>👥</Icon>
              </div>

              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
                Productores registrados
              </p>

              <p className="mt-1 text-3xl font-black">
                {cargando ? "…" : productores.length}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                <Icon size={18}>◈</Icon>
              </div>

              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
                Parcelas registradas
              </p>

              <p className="mt-1 text-3xl font-black">
                {cargando ? "…" : totalParcelas}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-300">
                <Icon size={18}>🌿</Icon>
              </div>

              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
                Superficie registrada
              </p>

              <p className="mt-1 text-3xl font-black">
                {cargando ? "…" : hectareas.toFixed(1)}
                <span className="ml-1 text-sm text-white/30">ha</span>
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-300">
                <Icon size={18}>✓</Icon>
              </div>

              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white/30">
                Productores con parcelas
              </p>

              <p className="mt-1 text-3xl font-black">
                {cargando ? "…" : conParcelas}
              </p>
            </div>
          </div>

          {/* BUSCADOR Y FILTROS */}
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/25">
                  ⌕
                </span>

                <input
                  value={busqueda}
                  onChange={(evento) => setBusqueda(evento.target.value)}
                  placeholder="Buscar productor, ubicación o cultivo..."
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.035] py-3 pl-11 pr-4 text-xs font-medium text-white outline-none placeholder:text-white/25 transition focus:border-emerald-400/30 focus:bg-white/[0.06]"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto">
                {["Todos", "Con parcelas", "Sin parcelas"].map((estado) => (
                  <button
                    type="button"
                    key={estado}
                    onClick={() => setFiltroEstado(estado)}
                    className={`whitespace-nowrap rounded-xl px-4 py-3 text-[10px] font-black transition ${
                      filtroEstado === estado
                        ? "bg-emerald-500 text-[#062118]"
                        : "border border-white/[0.08] bg-white/[0.035] text-white/45 hover:bg-white/[0.07] hover:text-white"
                    }`}
                  >
                    {estado}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TABLA DE PRODUCTORES */}
          <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035]">
            <div className="flex flex-col gap-2 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-black">
                  Registro de productores
                </h2>

                <p className="mt-0.5 text-[10px] text-white/30">
                  {cargando
                    ? "Consultando base de datos..."
                    : `${productoresFiltrados.length} productores encontrados`}
                </p>
              </div>

              <button
                type="button"
                onClick={exportarCSV}
                disabled={cargando || productoresFiltrados.length === 0}
                className="text-left text-[10px] font-black text-emerald-300 transition hover:text-emerald-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Exportar información ↓
              </button>
            </div>

            <div className="hidden grid-cols-[2fr_1.5fr_0.7fr_0.8fr_1fr_0.8fr] gap-4 border-b border-white/[0.05] bg-white/[0.025] px-5 py-3 lg:grid">
              {[
                "Productor",
                "Ubicación",
                "Parcelas",
                "Superficie",
                "Cultivos",
                "Estado",
              ].map((titulo) => (
                <span
                  key={titulo}
                  className="text-[9px] font-black uppercase tracking-wider text-white/25"
                >
                  {titulo}
                </span>
              ))}
            </div>

            {!cargando &&
              !error &&
              productoresFiltrados.map((productor) => (
                <button
                  type="button"
                  key={productor.id}
                  onClick={() =>
                    navigate(`/ingeniero/productores/${productor.id}`)
                  }
                  className="group grid w-full grid-cols-1 gap-4 border-b border-white/[0.05] px-5 py-5 text-left transition hover:bg-emerald-400/[0.035] lg:grid-cols-[2fr_1.5fr_0.7fr_0.8fr_1fr_0.8fr] lg:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300/20 to-emerald-600/30 text-xs font-black text-emerald-200">
                      {productor.iniciales}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-black text-white group-hover:text-emerald-300">
                        {productor.nombre}
                      </p>

                      <p className="mt-1 text-[9px] text-white/30">
                        {productor.telefono}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-emerald-300/60">📍</span>

                    <p className="text-[10px] font-bold text-white/65">
                      {productor.ubicacion}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-black">{productor.parcelas}</p>
                    <p className="text-[8px] text-white/25">unidades</p>
                  </div>

                  <div>
                    <p className="text-sm font-black">
                      {productor.hectareas.toFixed(2)}
                    </p>
                    <p className="text-[8px] text-white/25">hectáreas</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {productor.cultivos.length ? (
                      productor.cultivos.map((cultivo) => (
                        <span
                          key={cultivo}
                          className="rounded-lg border border-emerald-400/10 bg-emerald-400/[0.06] px-2 py-1 text-[8px] font-bold text-emerald-200/70"
                        >
                          {cultivo}
                        </span>
                      ))
                    ) : (
                      <span className="text-[9px] text-white/30">
                        Sin cultivos registrados
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[8px] font-black ${
                        productor.estado === "Con parcelas"
                          ? "bg-emerald-400/10 text-emerald-300"
                          : "bg-yellow-400/10 text-yellow-300"
                      }`}
                    >
                      {productor.estado}
                    </span>

                    <span className="text-white/20 transition group-hover:translate-x-1 group-hover:text-emerald-300">
                      →
                    </span>
                  </div>
                </button>
              ))}

            {cargando && (
              <div className="px-6 py-16 text-center">
                <p className="text-sm font-bold text-emerald-300">
                  Cargando productores...
                </p>

                <p className="mt-2 text-xs text-white/35">
                  Consultando el backend de AgriBest.
                </p>
              </div>
            )}

            {!cargando && !error && productoresFiltrados.length === 0 && (
              <div className="px-6 py-16 text-center">
                <div className="text-4xl opacity-30">🔎</div>

                <p className="mt-3 text-sm font-black text-white/60">
                  No encontramos productores
                </p>

                <p className="mt-1 text-[10px] text-white/25">
                  Intenta cambiar la búsqueda o registra un productor nuevo.
                </p>
              </div>
            )}
          </div>

          {/* ESTADÍSTICAS DE CULTIVOS Y CONEXIÓN */}
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 xl:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black">Cultivos registrados</h3>

                  <p className="mt-1 text-[10px] text-white/30">
                    Distribución según los registros de la base de datos
                  </p>
                </div>

                <span className="text-xs font-black text-emerald-300">
                  {cultivosApi.length} registros
                </span>
              </div>

              {distribucionCultivos.length > 0 ? (
                <>
                  <div className="mt-6 flex h-4 overflow-hidden rounded-full bg-white/[0.05]">
                    {distribucionCultivos.map((cultivo) => (
                      <div
                        key={cultivo.nombre}
                        title={`${cultivo.nombre}: ${cultivo.porcentaje}%`}
                        className={`${cultivo.color} h-full`}
                        style={{ width: `${cultivo.porcentaje}%` }}
                      />
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {distribucionCultivos.map((cultivo) => (
                      <div
                        key={cultivo.nombre}
                        className="flex items-center gap-2"
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${cultivo.color}`}
                        />

                        <div>
                          <p className="text-[9px] text-white/35">
                            {cultivo.nombre}
                          </p>

                          <p className="text-[10px] font-black">
                            {cultivo.porcentaje}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-8 rounded-xl border border-white/[0.06] p-5 text-center text-xs text-white/35">
                  Aún no hay cultivos registrados para mostrar estadísticas.
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-emerald-900/30 to-white/[0.025] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300/50">
                    Estado de conexión
                  </p>

                  <h3 className="mt-1 text-lg font-black">Base de datos</h3>
                </div>

                <span className="text-2xl">🗄️</span>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.035] p-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      !cargando && !error
                        ? "bg-emerald-400"
                        : "bg-yellow-400"
                    }`}
                  />

                  <p className="text-xs font-black">
                    {cargando
                      ? "Conectando..."
                      : error
                        ? "Revisar conexión"
                        : "Datos recibidos"}
                  </p>
                </div>

                <p className="mt-2 text-[10px] leading-5 text-white/40">
                  {error
                    ? "El frontend no pudo consultar todos los datos. Comprueba el backend y la configuración del proxy."
                    : "Los productores, parcelas y cultivos se consultan mediante la API de AgriBest."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => void cargarDatos()}
                disabled={cargando}
                className="mt-4 w-full rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-[10px] font-black text-emerald-300 transition hover:bg-emerald-400/[0.12] disabled:opacity-40"
              >
                Actualizar información ↻
              </button>
            </div>
          </div>
        </>
      )}

      {/* MODAL NUEVO PRODUCTOR */}
      {vista === "agribest" && modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={crearProductor}
            className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0b241b] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-300/60">
                  Registro
                </p>

                <h2 className="mt-1 text-xl font-black">Nuevo productor</h2>

                <p className="mt-2 text-xs text-white/40">
                  Los datos se guardarán en la base de datos de AgriBest.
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

            <label className="mt-6 block text-xs font-bold text-white/70">
              Nombre completo *
              <input
                required
                value={nombreNuevo}
                onChange={(evento) => setNombreNuevo(evento.target.value)}
                maxLength={120}
                placeholder="Nombre del productor"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
              />
            </label>

            <label className="mt-4 block text-xs font-bold text-white/70">
              Teléfono
              <input
                value={telefonoNuevo}
                onChange={(evento) => setTelefonoNuevo(evento.target.value)}
                maxLength={30}
                placeholder="Número de teléfono"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
              />
            </label>

            <label className="mt-4 block text-xs font-bold text-white/70">
              Correo electrónico
              <input
                type="email"
                value={correoNuevo}
                onChange={(evento) => setCorreoNuevo(evento.target.value)}
                maxLength={150}
                placeholder="correo@ejemplo.com"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-emerald-400/40"
              />
            </label>

            {errorFormulario && (
              <p className="mt-4 rounded-xl border border-red-400/20 bg-red-400/[0.08] p-3 text-xs text-red-300">
                {errorFormulario}
              </p>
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
                disabled={guardando}
                className="rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black text-[#062118] transition hover:bg-emerald-400 disabled:opacity-50"
              >
                {guardando ? "Guardando..." : "Guardar productor"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
