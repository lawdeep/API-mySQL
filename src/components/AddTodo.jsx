import { useState } from 'react'

export default function AddTodo({ onAdd, isAdding }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed || isAdding) return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="add-input"
        type="text"
        placeholder="Tulis tugas baru…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isAdding}
        maxLength={200}
      />
      <button className="add-button" type="submit" disabled={isAdding || !title.trim()}>
        {isAdding ? 'Menambah…' : 'Tambah'}
      </button>
    </form>
  )
}
