export default function TodoItem({ todo, isBusy, onToggle, onDelete }) {
  return (
    <li className={`flap-row ${todo.completed ? 'completed' : ''} ${isBusy ? 'pending-op' : ''}`}>
      <button
        className={`flap-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo)}
        disabled={isBusy}
        aria-label={todo.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
      >
        {todo.completed ? '✓' : ''}
      </button>

      <div className="flap-text">
        <span className="flap-title">{todo.title}</span>
        <span className="flap-status">{todo.completed ? 'Selesai' : 'Menunggu'}</span>
      </div>

      <span className="flap-id">#{String(todo.id).slice(-6)}</span>

      <button
        className="flap-delete"
        onClick={() => onDelete(todo.id)}
        disabled={isBusy}
        aria-label="Hapus tugas"
      >
        ✕
      </button>
    </li>
  )
}
