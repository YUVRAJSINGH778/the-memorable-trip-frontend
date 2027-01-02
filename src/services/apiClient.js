/**
 * Centralized API Client
 * Configured with base URL from environment variable VITE_API_BASE_URL.
 * Structured error handling and timeouts. It sends no login: staff work in the separate admin panel.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

class ApiClient {
  async request(endpoint, options = {}) {
    const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), options.timeout || 15000);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal,
      });

      // Handle HTTP error responses
      if (!response.ok) {
        let details = [];
        let answeredByBackend = false;
        let errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
        try {
          const errorJson = await response.json();
          answeredByBackend = true;
          if (Array.isArray(errorJson.details)) {
            details = errorJson.details;
          }
          if (errorJson.message) {
            errorMessage = errorJson.message;
          } else if (errorJson.errors && Array.isArray(errorJson.errors)) {
            errorMessage = errorJson.errors.join(', ');
          }
        } catch {
          // Response body wasn't JSON
        }

        const err = new Error(errorMessage);
        err.status = response.status;
        err.details = details;
        err.answeredByBackend = answeredByBackend;
        throw err;
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (err) {
      if (err.name === 'AbortError') {
        const timeoutError = new Error('Request timed out. Please check your connection and try again.');
        timeoutError.isTimeout = true;
        throw timeoutError;
      }
      throw err;
    } finally {
      // Only now: a reply that starts but never finishes must time out too
      clearTimeout(timeout);
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }
}

export const apiClient = new ApiClient();
export default apiClient;
