
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

export type Rol = 'agronomo' | 'agricultor'

export type UsuarioAutenticado = {
  id: number
  name: string
  email: string
  role: Rol
}

type AuthContextType = {
  rol: Rol | null
  nombre: string | null
  usuario: UsuarioAutenticado | null
  token: string | null
  login: (
    token: string,
    usuario: UsuarioAutenticado
  ) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const TOKEN_KEY = 'agribest_token'
const USER_KEY = 'agribest_usuario'

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY)
  )

  const [usuario, setUsuario] =
    useState<UsuarioAutenticado | null>(() => {
      try {
        const stored = localStorage.getItem(USER_KEY)
        return stored ? JSON.parse(stored) : null
      } catch {
        localStorage.removeItem(USER_KEY)
        localStorage.removeItem(TOKEN_KEY)
        return null
      }
    })

  const login = (
    nuevoToken: string,
    nuevoUsuario: UsuarioAutenticado
  ) => {
    localStorage.setItem(TOKEN_KEY, nuevoToken)
    localStorage.setItem(USER_KEY, JSON.stringify(nuevoUsuario))

    setToken(nuevoToken)
    setUsuario(nuevoUsuario)
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)

    setToken(null)
    setUsuario(null)
  }

  return (
    <AuthContext.Provider
      value={{
        rol: usuario?.role ?? null,
        nombre: usuario?.name ?? null,
        usuario,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth debe utilizarse dentro de AuthProvider'
    )
  }

  return context
}
