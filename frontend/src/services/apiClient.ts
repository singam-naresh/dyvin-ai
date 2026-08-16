import type { AppError } from "@/types";

export interface RequestOptions {
  method?: string | undefined;
  headers?: Record<string, string> | undefined;
  body?: string | null | undefined;
  timeoutMs?: number | undefined;
  params?: Record<string, string | number | boolean | undefined> | undefined;
  signal?: AbortSignal | undefined;
}

export class ApiClient {
  private baseUrl: string;
  private tokenProvider: () => string | null;

  constructor(
    baseUrl: string = (import.meta.env["VITE_API_BASE_URL"] as string) || "/api/v1",
    tokenProvider: () => string | null = () => localStorage.getItem("dyvin_auth_token")
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.tokenProvider = tokenProvider;
  }

  private normalizeError(error: unknown, status?: number): AppError {
    if (typeof error === "object" && error !== null && "code" in error && "message" in error) {
      const err = error as AppError;
      return {
        code: err.code || "INTERNAL_ERROR",
        message: err.message || "An unexpected error occurred",
        status: status ?? err.status ?? 500,
        retryable: err.retryable ?? (status ? status >= 500 || status === 429 : true),
        details: err.details,
      };
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        code: "NETWORK_ERROR",
        message: "Request was cancelled or timed out",
        status: 408,
        retryable: true,
      };
    }

    if (status === 401) {
      return {
        code: "UNAUTHORIZED",
        message: "Authentication session expired or invalid",
        status: 401,
        retryable: false,
      };
    }

    if (status === 403) {
      return {
        code: "FORBIDDEN",
        message: "You do not have permission to access this resource",
        status: 403,
        retryable: false,
      };
    }

    if (status === 404) {
      return {
        code: "NOT_FOUND",
        message: "The requested resource was not found",
        status: 404,
        retryable: false,
      };
    }

    if (status === 429) {
      return {
        code: "RATE_LIMITED",
        message: "Rate limit exceeded. Please wait a moment before trying again.",
        status: 429,
        retryable: true,
      };
    }

    return {
      code: "INTERNAL_ERROR",
      message: error instanceof Error ? error.message : "Network error. Please check your connection.",
      status: status ?? 500,
      retryable: true,
    };
  }

  public async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { timeoutMs = 12000, params, headers, method = "GET", body, signal } = options;

    let url = `${this.baseUrl}/${endpoint.replace(/^\//, "")}`;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
      const queryString = searchParams.toString();
      if (queryString) {
        url += (url.includes("?") ? "&" : "?") + queryString;
      }
    }

    const token = this.tokenProvider();
    const defaultHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const init: RequestInit = {
      method,
      headers: defaultHeaders,
      signal: signal || controller.signal,
    };

    if (body !== undefined && body !== null) {
      init.body = body;
    }

    try {
      const response = await fetch(url, init);
      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorData: unknown;
        try {
          errorData = await response.json();
        } catch {
          errorData = { message: response.statusText };
        }
        throw this.normalizeError(errorData, response.status);
      }

      if (response.status === 204) {
        return undefined as T;
      }

      const data = (await response.json()) as T;
      return data;
    } catch (err) {
      clearTimeout(timeoutId);
      throw this.normalizeError(err);
    }
  }

  public get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "GET" });
  }

  public post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : null,
    });
  }

  public patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: body !== undefined ? JSON.stringify(body) : null,
    });
  }

  public delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" });
  }
}

export const apiClient = new ApiClient();
