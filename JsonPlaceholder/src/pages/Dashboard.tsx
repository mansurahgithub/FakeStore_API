import { Navigate } from 'react-router-dom'

const Dashboard = () => {
  const isAuth = Boolean(localStorage.getItem('isLoggedIn') || localStorage.getItem('user'))

  if (!isAuth) {
    return <Navigate to='/login' replace />
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to the Dashboard</h1>
      <p>Use the navigation bar to add posts or view posts.</p>
    </div>
  )
}

export default Dashboard