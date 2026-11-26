// Small client for the mock API. Normalises success and error responses.
export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(path, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Network error. Please check your connection and try again.', 0);
  }

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new ApiError(json?.message || 'Something went wrong. Please try again.', res.status, json?.errors);
  }
  return json.data;
}

export const endpoints = {
  partners: '/api/partners',
  testimonials: '/api/testimonials',
  opportunities: '/api/opportunities',
  faqs: '/api/faqs',
  subscribe: '/api/subscribe',
  enquiries: '/api/enquiries',
};
