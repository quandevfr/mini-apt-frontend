import { isAxiosError } from 'axios';

export interface AuthError {
  status?: number;
  message: string;
}

export const toAuthError = (error: unknown, fallback: string): AuthError => ({
  status: isAxiosError(error) ? error.response?.status : undefined,
  message: fallback,
});
