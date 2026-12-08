// Cliente HTTP do Sistema de Gestão Pessoal.
//
// Base configurável pela variável de ambiente VITE_API_URL
// (padrão: http://localhost:5000, o back-end local).
// Contrato real do back-end (lh5818181/GestaoPessoal-backend):
//   POST /auth/register  { name, email, password }        -> 201 { message, user }
//   POST /auth/login     { email, password }              -> 200 { token, user }
//   GET  /auth/me        Authorization: Bearer <token>   -> 200 { user }
// Erros seguem o formato { "message": "..." }.
//
// ATENÇÃO: o back-end expõe apenas autenticação. Finanças, Metas e Tarefas
// ainda não têm rotas — nenhum endpoint além dos acima é chamado aqui.

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';
const TOKEN_KEY = 'gp_token';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthResponse {
  token: string;
  user: AuthUser;
}

interface RegisterResponse {
  message: string;
  user: AuthUser;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor. Verifique se o back-end está rodando.',
    );
  }

  const data: unknown = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      (data as { message?: string }).message ?? 'Erro ao comunicar com o servidor.';
    throw new Error(message);
  }

  return data as T;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

/** Autentica o usuário e persiste o JWT (válido por 1h). */
export async function login(email: string, password: string): Promise<AuthUser> {
  const data = await request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data.user;
}

/**
 * Cria a conta. O registro não devolve token, então o usuário criado é
 * retornado sem autenticar — quem chama decide entre pedir login ou
 * autenticar em seguida com as mesmas credenciais.
 */
export async function register(
  name: string,
  email: string,
  password: string,
): Promise<AuthUser> {
  const data = await request<RegisterResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  return data.user;
}

/** Retorna o usuário da sessão atual a partir do token salvo. */
export async function getCurrentUser(): Promise<AuthUser> {
  const token = getToken();
  if (!token) {
    throw new Error('Sessão expirada. Faça login novamente.');
  }
  const data = await request<{ user: AuthUser }>('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data.user;
}

/** Encerra a sessão removendo o token salvo. */
export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export const api = {
  login,
  register,
  getCurrentUser,
  logout,
  getToken,
};
