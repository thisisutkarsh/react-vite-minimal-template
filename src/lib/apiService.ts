export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export async function apiRequest<T>(
    url: string,
    options: RequestInit & { method?: HttpMethod } = {}
): Promise<T> {
  const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
  })
  if (!response.ok) {
      const text = await response.text()
      throw new Error(text || `Request failed with ${response.status}`)
  }
    return (await response.json()) as T
}


