import axiosInstance from './axiosInstance'

// GET /todos — mengambil semua todo
export const getTodos = async () => {
  const response = await axiosInstance.get('/todos')
  return response.data
}

// POST /todos — menambah todo baru
export const createTodo = async (title) => {
  const response = await axiosInstance.post('/todos', {
    title,
    completed: false,
  })
  return response.data
}

// PUT /todos/:id — update todo (dipakai untuk toggle completed)
export const updateTodo = async (id, payload) => {
  const response = await axiosInstance.put(`/todos/${id}`, payload)
  return response.data
}

// DELETE /todos/:id — menghapus todo
export const deleteTodo = async (id) => {
  await axiosInstance.delete(`/todos/${id}`)
  return id
}
