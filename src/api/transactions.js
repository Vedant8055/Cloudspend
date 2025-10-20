import http from './http.js'

export async function listTransactions() {
  const { data } = await http.get('/transactions')
  return data
}

export async function addTransaction(payload) {
  // In prototype, just send JSON, ignore file upload
  const { data } = await http.post('/transactions', payload)
  return data
}


