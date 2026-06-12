const BASE_URL = 'http://localhost:3001/api'

const getToken = () => localStorage.getItem('token')

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
})

// Auth
export const registerUser = async (data: {
  email: string; name: string; username: string
  password: string; favoriteTeam: string; avatar: string
}) => {
  const res = await fetch(`${BASE_URL}/auth/register`, { method: 'POST', headers: headers(), body: JSON.stringify(data) })
  return res.json()
}

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/login`, { method: 'POST', headers: headers(), body: JSON.stringify({ email, password }) })
  return res.json()
}

export const getMe = async () => {
  const res = await fetch(`${BASE_URL}/auth/me`, { headers: headers() })
  return res.json()
}

// Matches
export const fetchMatches = async () => {
  const res = await fetch(`${BASE_URL}/matches`, { headers: headers() })
  return res.json()
}

// Rankings
export const fetchRankings = async () => {
  const res = await fetch(`${BASE_URL}/rankings`, { headers: headers() })
  return res.json()
}

// Salas
export const fetchMySalas = async () => {
  const res = await fetch(`${BASE_URL}/salas`, { headers: headers() })
  return res.json()
}

export const createSala = async (name: string, maxMembers: number) => {
  const res = await fetch(`${BASE_URL}/salas`, { method: 'POST', headers: headers(), body: JSON.stringify({ name, maxMembers }) })
  return res.json()
}

export const joinSala = async (code: string) => {
  const res = await fetch(`${BASE_URL}/salas/join`, { method: 'POST', headers: headers(), body: JSON.stringify({ code }) })
  return res.json()
}

// Predictions
export const createPrediction = async (matchId: string, salaId: string, predictedHome: number, predictedAway: number) => {
  const res = await fetch(`${BASE_URL}/predictions`, { method: 'POST', headers: headers(), body: JSON.stringify({ matchId, salaId, predictedHome, predictedAway }) })
  return res.json()
}

export const fetchMyPredictions = async () => {
  const res = await fetch(`${BASE_URL}/predictions/me`, { headers: headers() })
  return res.json()
}