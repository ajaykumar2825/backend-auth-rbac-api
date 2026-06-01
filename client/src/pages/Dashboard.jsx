import { useState, useEffect } from 'react'
import { tasksAPI } from '../services/api'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('pending')
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fetchTasks = async () => {
    try {
      const { data } = await tasksAPI.getAll()
      setTasks(data.data)
    } catch (err) {
      setError('Failed to fetch tasks')
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const clearForm = () => {
    setTitle('')
    setDescription('')
    setStatus('pending')
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    try {
      if (editingId) {
        await tasksAPI.update(editingId, { title, description, status })
        setMessage('Task updated!')
      } else {
        await tasksAPI.create({ title, description, status })
        setMessage('Task created!')
      }
      clearForm()
      fetchTasks()
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving task')
    }
  }

  const handleEdit = (task) => {
    setTitle(task.title)
    setDescription(task.description || '')
    setStatus(task.status)
    setEditingId(task.id)
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this task?')) {
      try {
        await tasksAPI.delete(id)
        setMessage('Task deleted')
        fetchTasks()
      } catch (err) {
        setError('Error deleting task')
      }
    }
  }

  return (
    <div className="container">
      <h2>Task Dashboard</h2>
      {message && <div style={{ color: 'green' }}>{message}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', padding: 8, marginBottom: 5 }}
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 5 }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: 8, marginBottom: 5 }}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <div>
          <button type="submit" style={{ background: '#1677ff', color: 'white', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>
            {editingId ? 'Update' : 'Create'}
          </button>
          {editingId && (
            <button type="button" onClick={clearForm} style={{ marginLeft: 10, background: '#ccc', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td>{task.title}</td>
              <td>{task.status}</td>
              <td>
                <button onClick={() => handleEdit(task)} style={{ marginRight: 5 }}>Edit</button>
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No tasks yet</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}