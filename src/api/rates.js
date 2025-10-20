import http from './http.js'

export async function getRates() {
  const { data } = await http.get('/rates')
  return data
}


