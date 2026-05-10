import axios, { AxiosError, type AxiosInstance } from "axios";
import type { ApiError } from "@/types/api";

let authToken: string | undefined;

const DEFAULT_ERROR_MESSAGE = "אירעה שגיאה בבקשה. נסו שוב.";

export function setAuthToken(token?: string): void {
  authToken = token;
}

export function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 500;
    const payload = error.response?.data;

    if (payload && typeof payload === "object") {
      const possibleMessage =
        "message" in payload && typeof payload.message === "string"
          ? payload.message
          : undefined;

      const details =
        "details" in payload && typeof payload.details === "object"
          ? (payload.details as Record<string, unknown>)
          : undefined;

      return {
        status,
        message: possibleMessage ?? DEFAULT_ERROR_MESSAGE,
        details,
      };
    }

    return {
      status,
      message: error.message || DEFAULT_ERROR_MESSAGE,
    };
  }

  if (error instanceof Error) {
    return {
      status: 500,
      message: error.message || DEFAULT_ERROR_MESSAGE,
    };
  }

  return {
    status: 500,
    message: DEFAULT_ERROR_MESSAGE,
  };
}

export function createHttpClient(): AxiosInstance {
  const httpClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });

  httpClient.interceptors.request.use((config) => {
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
  });

  httpClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const normalizedError = normalizeApiError(error);

      if (normalizedError.status === 401 && typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("app:unauthorized"));
      }

      return Promise.reject(normalizedError);
    },
  );

  return httpClient;
}

export const httpClient = createHttpClient();
