import client from './client'

export const getTables = () => client.get('/tables').then((res) => res.data)

export const getTablesByStatus = (status) =>
  client.get(`/tables/status/${status}`).then((res) => res.data)

export const getTable = (id) => client.get(`/tables/${id}`).then((res) => res.data)

export const createTable = (payload) => client.post('/tables', payload).then((res) => res.data)

export const updateTable = (id, payload) =>
  client.put(`/tables/${id}`, payload).then((res) => res.data)

export const updateTableStatus = (id, status) =>
  client.patch(`/tables/${id}/status`, { status }).then((res) => res.data)

export const deleteTable = (id) => client.delete(`/tables/${id}`)
