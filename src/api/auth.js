import client from './client'

export const login = (username, password) =>
  client.post('/auth/login', { username, password }).then((res) => res.data)

export const register = (payload) =>
  client.post('/auth/register', payload).then((res) => res.data)
