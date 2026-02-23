export class HttpError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  code?: string;

  constructor(status: number, message: string, errors?: Record<string, string[]>, code?: string) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.code = code;
    this.name = 'HttpError';
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions extends RequestInit {
  method?: HttpMethod;
  body?: unknown;
}

export async function http<T = unknown>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4001';
  const url = `${baseUrl}${endpoint}`;

  const { method = 'GET', body, headers = {}, ...restOptions } = options;

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    credentials: 'include',
    ...restOptions,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, config);
    
    let data: any = {};
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json().catch(() => ({}));
    }

    if (!response.ok) {
      const errorMessage = data.message || data.error || `HTTP ${response.status}: ${response.statusText}`;
      const errors = data.errors || data.validationErrors;
      const code = data.code;

      if (response.status === 401) {
        if (typeof window !== 'undefined') {
          const currentPath = window.location.pathname + window.location.search;
          const redirectPath = currentPath !== '/login'
            ? `/login?next=${encodeURIComponent(currentPath)}`
            : '/login';
          
          Promise.resolve().then(() => {
            window.location.replace(redirectPath);
          });
          
          throw new HttpError(response.status, errorMessage, errors, code);
        }
      }

      throw new HttpError(response.status, errorMessage, errors, code);
    }

    return data as T;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (error instanceof TypeError && (error.message.includes('fetch') || error.message.includes('Failed to fetch'))) {
      const errorMsg = baseUrl 
        ? `Failed to connect to server at ${baseUrl}. Please ensure the backend is running.`
        : 'Failed to connect to server. Please check your API configuration.';
      throw new HttpError(0, errorMsg);
    }

    throw new HttpError(500, error instanceof Error ? error.message : 'Network error');
  }
}
