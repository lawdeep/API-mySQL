import { useEffect, useState, useMemo, useCallback } from 'react'
import { getTodos, createTodo, updateTodo, deleteTodo } from './api/todoApi'
import AddTodo from './components/AddTodo'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import StatusMessage from './components/StatusMessage'
import './App.css'

function extractErrorMessage(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback
}

export default function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  // Loading & error state — dipisah per jenis operasi
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [isAdding, setIsAdding] = useState(false)
  const [addError, setAddError] = useState(null)

  const [busyIds, setBusyIds] = useState(new Set())
  const [actionError, setActionError] = useState(null)

  const fetchTodos = useCallback(async () => {
    setIsLoading(true)
    setLoadError(null)
    try {
      const data = await getTodos()
      setTodos(Array.isArray(data) ? data : data?.data ?? [])
    } catch (err) {
      setLoadError(extractErrorMessage(err, 'Gagal memuat daftar tugas dari server.'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const handleAdd = async (title) => {
    setIsAdding(true)
    setAddError(null)
    try {
      const newTodo = await createTodo(title)
      setTodos((prev) => [...prev, newTodo])
    } catch (err) {
      setAddError(extractErrorMessage(err, 'Gagal menambah tugas baru.'))
    } finally {
      setIsAdding(false)
    }
  }

  const setBusy = (id, busy) => {
    setBusyIds((prev) => {
      const next = new Set(prev)
      if (busy) next.add(id)
      else next.delete(id)
      return next
    })
  }

  const handleToggle = async (todo) => {
    setActionError(null)
    setBusy(todo.id, true)
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed })
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, ...updated } : t)))
    } catch (err) {
      setActionError(extractErrorMessage(err, 'Gagal mengubah status tugas.'))
    } finally {
      setBusy(todo.id, false)
    }
  }

  const handleDelete = async (id) => {
    setActionError(null)
    setBusy(id, true)
    try {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setActionError(extractErrorMessage(err, 'Gagal menghapus tugas.'))
      setBusy(id, false)
    }
  }

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.completed).length

  return (
    <div className="board">
      <header className="board-header">
        <div>
          <p className="board-subtitle">Integrasi API</p>
        </div>
        <div className="board-count">
          {remaining} CATATAN AKTIF / {todos.length} TOTAL CATATAN
        </div>
      </header>

      <AddTodo onAdd={handleAdd} isAdding={isAdding} />
      {addError && <StatusMessage error={addError} onRetry={() => setAddError(null)} />}

      <FilterBar current={filter} onChange={setFilter} />

      {actionError && <StatusMessage error={actionError} onRetry={() => setActionError(null)} />}

      {isLoading && <StatusMessage loading loadingText="Memuat papan tugas…" />}

      {!isLoading && loadError && (
        <StatusMessage error={loadError} onRetry={fetchTodos} />
      )}

      {!isLoading && !loadError && (
        <TodoList
          todos={filteredTodos}
          busyIds={busyIds}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}
