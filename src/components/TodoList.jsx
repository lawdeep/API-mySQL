import TodoItem from './TodoItem'

export default function TodoList({ todos, busyIds, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <div className="empty-state">PAPAN KOSONG — belum ada tugas di kategori ini.</div>
  }

  return (
    <ul className="flap-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isBusy={busyIds.has(todo.id)}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
