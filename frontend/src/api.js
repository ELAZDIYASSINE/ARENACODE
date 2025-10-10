export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    let msg = `${res.status}`
    try { const data = await res.json(); msg = data.error || msg } catch {}
    throw new Error(msg)
  }
  return res.json()
}

export const endpoints = {
  health: () => api('/health'),
  register: (body) => api('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => api('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => api('/me'),
  challenges: () => api('/challenges'),
  challenge: (slug) => api(`/challenges/${slug}`),
  submit: (body) => api('/submissions', { method: 'POST', body: JSON.stringify(body) }),
  mySubs: () => api('/submissions/mine'),
  leaderboard: () => api('/leaderboard'),
  // Chat
  listMessages: (challengeId) => api(`/messages/${challengeId}`),
  listRoomMessages: (room) => api(`/messages/room/${encodeURIComponent(room)}`),
  createMessage: (body) => api('/messages', { method: 'POST', body: JSON.stringify(body) }),
  updateMessage: (id, body) => api(`/messages/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteMessage: (id) => api(`/messages/${id}`, { method: 'DELETE' }),
}
