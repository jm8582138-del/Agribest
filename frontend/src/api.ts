
const API_BASE_URL = '/api';

const TOKEN_KEY = 'agribest_token';

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY);

  // Normalizar la ruta para evitar barras duplicadas.
  const cleanEndpoint = endpoint.replace(/^\/+/, '');

  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(
    `${API_BASE_URL}/${cleanEndpoint}`,
    {
      ...options,
      headers,
    },
  );

  if (response.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('agribest_usuario');

    if (window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
  }

  return response;
}
