import { createContext, useContext, useState, type ReactNode } from 'react'

type Rol = 'agronomo' | 'agricultor'

type AuthContextType = {
  rol: Rol | null
  nombre: string | null
  login: (rol: Rol, nombre: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [rol, setRol] = useState<Rol | null>(null)
  const [nombre, setNombre] = useState<string | null>(null)

  const login = (rol: Rol, nombre: string) => {
    setRol(rol)
    setNombre(nombre)
  }

  const logout = () => {
    setRol(null)
    setNombre(null)
  }

  return (
    <AuthContext.Provider value={{ rol, nombre, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)

  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return ctx
}