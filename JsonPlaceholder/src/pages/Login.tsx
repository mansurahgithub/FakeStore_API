import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [login, setLogin] = useState({ email: '', password: '' })
  const navigate = useNavigate()
  const { login: authLogin } = useAuth()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const raw = localStorage.getItem('user')
    if (!raw) {
      alert('User not found. Please register first.')
      return
    }

    let userData
    try {
      userData = JSON.parse(raw)
    } catch {
      alert('Invalid stored user data. Please register again.')
      return
    }

    if (userData.email === login.email && userData.password === login.password) {
      authLogin()
      navigate('/dashboard')
    } else {
      alert('Invalid credentials')
    }
  }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h1>Login </h1>
            <input type="email" placeholder='Email' value={login.email} onChange={(e) => setLogin({
                ...login, email: e.target.value
            })} />
            <input type="password" placeholder='Password' value={login.password} onChange={(e) => setLogin({
                ...login, password: e.target.value
            })} />
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login