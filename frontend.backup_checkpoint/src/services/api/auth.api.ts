import { get, post } from './client';
import type {
  AuthResponse,
  AuthTokens,
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
  RefreshTokenRequest,
  AuthUser,
} from '@app-types/auth.types';

/* -------------------------------------------------------------------------- */
/*                               Authentication                               */
/* -------------------------------------------------------------------------- */

/**
 * POST /auth/register
 */
export async function register(
  data: RegisterRequest,
): Promise<AuthResponse> {
  return post<AuthResponse>('/auth/register', data);
}

/**
 * POST /auth/login
 */
export async function login(
  data: LoginRequest,
): Promise<AuthResponse> {
  return post<AuthResponse>('/auth/login', data);
}

/**
 * POST /auth/logout
 */
export async function logout(
  refreshToken: string,
): Promise<{ message: string }> {
  return post<{ message: string }>('/auth/logout', { refreshToken });
}

/**
 * POST /auth/refresh
 */
export async function refreshTokens(
  data: RefreshTokenRequest,
): Promise<AuthTokens> {
  return post<AuthTokens>('/auth/refresh', data);
}

/**
 * POST /auth/forgot-password
 */
export async function forgotPassword(
  data: ForgotPasswordRequest,
): Promise<{ message: string }> {
  return post<{ message: string }>('/auth/forgot-password', data);
}

/**
 * POST /auth/reset-password
 */
export async function resetPassword(
  data: ResetPasswordRequest,
): Promise<{ message: string }> {
  return post<{ message: string }>('/auth/reset-password', data);
}

/**
 * POST /auth/verify-email
 */
export async function verifyEmail(
  data: VerifyEmailRequest,
): Promise<{ message: string }> {
  return post<{ message: string }>('/auth/verify-email', data);
}

/**
 * GET /auth/me
 */
export async function getMe(): Promise<AuthUser> {
  return get<AuthUser>('/auth/me');
}