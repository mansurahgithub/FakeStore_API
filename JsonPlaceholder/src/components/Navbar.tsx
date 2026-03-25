import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#f0f0f0' }}>
      <h2>Post Dashboard</h2>
      <button onClick={() => navigate('/add-post')}>Add Post</button>
      <button onClick={() => navigate('/posts')}>Posts</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Navbar