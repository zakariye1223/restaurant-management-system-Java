import client from './client'

export const getReservations = () => client.get('/reservations').then((res) => res.data)

export const getReservation = (id) => client.get(`/reservations/${id}`).then((res) => res.data)

export const createReservation = (payload, tableId) =>
  client
    .post('/reservations', payload, { params: { tableId } })
    .then((res) => res.data)

export const updateReservationStatus = (id, status) =>
  client.patch(`/reservations/${id}/status`, { status }).then((res) => res.data)

export const deleteReservation = (id) => client.delete(`/reservations/${id}`)
