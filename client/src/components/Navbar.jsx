import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const token = localStorage.getItem('token')
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/auth')
  }

  return (
    <nav style={{ background: '#1677ff', padding: '10px 20px', color: 'white' }}>
      <span style={{ fontWeight: 'bold' }}>Primetrade.ai Task Manager</span>
      <div style={{ float: 'right' }}>
        {!token ? (
          <Link to="/auth" style={{ color: 'white', marginRight: 10 }}>Login</Link>
        ) : (
          <>
            <Link to="/dashboard" style={{ color: 'white', marginRight: 10 }}>Dashboard</Link>
            <button onClick={logout} style={{ background: 'transparent', border: '1px solid white', color: 'white', borderRadius: 4, cursor: 'pointer' }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}