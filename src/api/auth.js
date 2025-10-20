import http from './http.js'

export async function login(credentials) {
  const { data } = await http.post('/auth/login', credentials)
  return data
}


