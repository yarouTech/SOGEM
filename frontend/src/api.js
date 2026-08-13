const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.detail || data.error || `Request failed (${response.status})`)
  }
  return data
}

export const api = {
  getSite: () => request('/api/site'),
  saveSite: (site, adminKey) => request('/api/site', {
    method: 'PUT',
    headers: { 'x-admin-key': adminKey },
    body: JSON.stringify(site)
  }),
  createInquiry: (payload) => request('/api/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  getInquiries: (adminKey) => request('/api/inquiries', {
    headers: { 'x-admin-key': adminKey }
  }),
  updateInquiry: (id, patch, adminKey) => request(`/api/inquiries/${id}`, {
    method: 'PATCH',
    headers: { 'x-admin-key': adminKey },
    body: JSON.stringify(patch)
  }),
  deleteInquiry: (id, adminKey) => request(`/api/inquiries/${id}`, {
    method: 'DELETE',
    headers: { 'x-admin-key': adminKey }
  })
}
