import { apiFetch } from "../api";

import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, type Rol, type UsuarioAutenticado } from '../context/AuthContext'

type RespuestaAuth = {
  message?: string
  token: string
  user: UsuarioAutenticado
}

export default function LoginPage() {
  const [modo, setModo] = useState<'login' | 'registro'>('login')
  const [rol, setRol] = useState<Rol>('agronomo')
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setMensaje('')
    setCargando(true)

    try {
      const endpoint =
        modo === 'registro'
          ? '/auth/register'
          : '/auth/login'

      const body =
        modo === 'registro'
          ? { name: nombre.trim(), email: email.trim(), password, role: rol }
          : { email: email.trim(), password }

      const response = await apiFetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'No fue posible completar la operación.'
        )
      }

      const resultado = data as RespuestaAuth

      if (!resultado.token || !resultado.user) {
        throw new Error('El servidor no devolvió la sesión esperada.')
      }

      login(resultado.token, resultado.user)
      setMensaje('Acceso correcto. Bienvenido a AgriBest.')

      navigate('/ingeniero', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo conectar con el servidor.'
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="agribest-login relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="login-background absolute inset-0" />
      <div className="login-overlay absolute inset-0" />

      <div className="absolute left-6 top-6 z-10 flex items-center gap-3 sm:left-8 sm:top-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl shadow-lg backdrop-blur-md">
          🌱
        </div>
        <div>
          <p className="font-bold tracking-wide text-white">AgriBest</p>
          <p className="text-[10px] tracking-[0.15em] text-white/65">
            COPILOTO AGRONÓMICO
          </p>
        </div>
      </div>

      <section className="login-glass relative z-10 my-12 w-full max-w-md rounded-3xl p-6 shadow-2xl sm:p-9">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-3xl shadow-lg backdrop-blur-md">
            🌿
          </div>

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-200">
            Tu campo, más inteligente
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white">
            AgriBest
          </h1>

          <p className="mt-2 text-sm text-white/70">
            {modo === 'login'
              ? 'Bienvenido de nuevo'
              : 'Crea tu cuenta agronómica'}
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-white/15 bg-black/15 p-1">
          <button
            type="button"
            onClick={() => {
              setModo('login')
              setError('')
              setMensaje('')
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              modo === 'login'
                ? 'bg-emerald-500 text-white shadow-lg'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            Iniciar sesión
          </button>

          <button
            type="button"
            onClick={() => {
              setModo('registro')
              setError('')
              setMensaje('')
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              modo === 'registro'
                ? 'bg-emerald-500 text-white shadow-lg'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            Crear cuenta
          </button>
        </div>

        {modo === 'registro' && (
          <div className="mb-5">
            <label htmlFor="nombre" className="mb-2 block text-sm font-medium text-white/90">
              Nombre completo
            </label>
            <input
              id="nombre"
              type="text"
              autoComplete="name"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="login-input-wrapper w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/45"
              placeholder="Tu nombre completo"
            />
          </div>
        )}

        {modo === 'registro' && (
          <div className="mb-5">
            <label htmlFor="rol" className="mb-2 block text-sm font-medium text-white/90">
              Tipo de cuenta
            </label>
            <select
              id="rol"
              value={rol}
              onChange={(e) => setRol(e.target.value as Rol)}
              className="login-input-wrapper w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none"
            >
              <option className="text-black" value="agronomo">
                Ingeniero agrónomo
              </option>
              <option className="text-black" value="agricultor">
                Productor
              </option>
            </select>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/90">
              Correo electrónico
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input-wrapper w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/45"
              placeholder="nombre@correo.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-white/90">
              Contraseña
            </label>

            <div className="login-input-wrapper flex items-center gap-3 rounded-xl px-4">
              <input
                id="password"
                name="password"
                type={mostrarPassword ? 'text' : 'password'}
                autoComplete={modo === 'login' ? 'current-password' : 'new-password'}
                minLength={8}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-white/45"
                placeholder="Mínimo 8 caracteres"
              />

              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                className="shrink-0 text-xs font-semibold text-emerald-200 hover:text-white"
              >
                {mostrarPassword ? 'Ocultar' : 'Ver'}
              </button>
            </div>
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-red-300/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          )}

          {mensaje && (
            <div role="status" className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
              {mensaje}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="login-submit mt-1 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cargando
              ? 'Procesando...'
              : modo === 'login'
                ? 'Entrar a AgriBest'
                : 'Crear mi cuenta'}

            {!cargando && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <div className="my-6 h-px bg-white/15" />

        <p className="text-center text-xs leading-relaxed text-white/55">
          Plataforma de gestión y seguimiento agronómico
        </p>
      </section>

      <p className="absolute bottom-3 left-4 right-4 z-10 text-center text-xs text-white/50">
        © {new Date().getFullYear()} AgriBest · Copiloto Agronómico
      </p>
    </main>
  )
}
