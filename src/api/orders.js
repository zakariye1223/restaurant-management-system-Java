import client from './client'

export const getOrders = () => client.get('/orders').then((res) => res.data)

export const getOrder = (id) => client.get(`/orders/${id}`).then((res) => res.data)

export const createOrder = (payload) => client.post('/orders', payload).then((res) => res.data)

export const updateOrderStatus = (id, status) =>
  client.patch(`/orders/${id}/status`, { status }).then((res) => res.data)

export const deleteOrder = (id) => client.delete(`/orders/${id}`)
