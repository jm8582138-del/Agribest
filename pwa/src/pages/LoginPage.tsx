import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [rol, setRol] = useState<'agronomo' | 'agricultor'>('agronomo')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    login(
      rol,
      rol === 'agronomo' ? 'Ing. Agrónomo' : 'Productor'
    )

    navigate('/inicio')
  }

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        <div className="text-center mb-8">
          <p className="font-display text-3xl text-leaf">
            AgriBest
          </p>

          <p className="text-sm text-ink/60 mt-1">
            Copiloto Agronómico
          </p>
        </div>

        <div className="bg-white border border-line rounded-sm p-8">

          <div className="flex mb-6 border border-line rounded-sm overflow-hidden">

            <button
              type="button"
              onClick={() => setRol('agronomo')}
              className={`flex-1 text-sm font-medium py-2.5 ${
                rol === 'agronomo'
                  ? 'bg-leaf text-white'
                  : 'text-ink/60'
              }`}
            >
              Ingeniero Agrónomo
            </button>

            <button
              type="button"
              onClick={() => setRol('agricultor')}
              className={`flex-1 text-sm font-medium py-2.5 ${
                rol === 'agricultor'
                  ? 'bg-leaf text-white'
                  : 'text-ink/60'
              }`}
            >
              Productor
            </button>

          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >

            <div>
              <label className="text-sm font-medium block mb-1.5">
                Correo electrónico
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-line rounded-sm px-3 py-2.5 text-sm"
                placeholder="nombre@correo.com"
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1.5">
                Contraseña
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-line rounded-sm px-3 py-2.5 text-sm"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="bg-sprout text-white font-medium text-sm py-2.5 rounded-sm mt-2"
            >
              Iniciar sesión
            </button>

            <a
              href="#"
              className="text-sm text-leaf text-center"
            >
              ¿Olvidaste tu contraseña?
            </a>

          </form>

        </div>
      </div>
    </div>
  )
}