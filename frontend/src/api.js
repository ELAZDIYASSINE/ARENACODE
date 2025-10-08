const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
  const res = await fetch(`${API}${path}`, { ...options, headers })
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
  quizzes: (language) => api(`/quizzes${language ? `?language=${encodeURIComponent(language)}` : ''}`),
  quiz: (slug) => api(`/quizzes/${slug}`),
  submitQuiz: (id, answers) => api(`/quizzes/${id}/submit`, { method: 'POST', body: JSON.stringify({ answers }) }),
  leaderboard: () => api('/leaderboard'),
}
