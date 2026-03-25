import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import AddPost from './components/AddPost'
import PostList from './components/PostList'
import { AuthProvider, useAuth } from './context/AuthContext'

function AppContent() {
  const { isAuth } = useAuth()

  return (
    <div>
      {isAuth && <Navbar />}
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path='/dashboard' element={isAuth ? <Dashboard /> : <Navigate to='/login' replace />} />
        <Route path='/add-post' element={isAuth ? <AddPost /> : <Navigate to='/login' replace />} />
        <Route path='/posts' element={isAuth ? <PostList /> : <Navigate to='/login' replace />} />

        <Route path='*' element={isAuth ? <Navigate to='/dashboard' replace /> : <LandingPage />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
