import client from './client'

export const getMenuItems = () => client.get('/menu-items').then((res) => res.data)

export const getAvailableMenuItems = () =>
  client.get('/menu-items/available').then((res) => res.data)

export const getMenuItemsByCategory = (categoryId) =>
  client.get(`/menu-items/category/${categoryId}`).then((res) => res.data)

export const getMenuItem = (id) => client.get(`/menu-items/${id}`).then((res) => res.data)

export const createMenuItem = (payload, categoryId) =>
  client
    .post('/menu-items', payload, { params: { categoryId } })
    .then((res) => res.data)

export const updateMenuItem = (id, payload, categoryId) =>
  client
    .put(`/menu-items/${id}`, payload, { params: categoryId ? { categoryId } : {} })
    .then((res) => res.data)

export const deleteMenuItem = (id) => client.delete(`/menu-items/${id}`)
