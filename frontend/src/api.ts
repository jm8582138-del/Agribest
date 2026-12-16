// Dirección base del backend.
// - En desarrollo se usa "/api" y Vite reenvía las peticiones a http://localhost:3000.
// - En producción (Vercel, Netlify, etc.) se define VITE_API_URL con la URL pública
//   del backend, por ejemplo https://agribest-backend.onrender.com
export const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

const TOKEN_KEY = 'agribest_token';

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY);

  // Normalizar la ruta para evitar barras duplicadas.
  const cleanEndpoint = endpoint.replace(/^\/+/, '');

  const headers = new Headers(options.headers);

  // Las fotografías se envían como FormData: el navegador agrega
  // el Content-Type correcto, así que no se debe forzar JSON.
  const esFormData = options.body instanceof FormData;

  if (!headers.has('Content-Type') && options.body !== undefined && !esFormData) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}/${cleanEndpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('agribest_usuario');

    if (window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
  }

  return response;
}
