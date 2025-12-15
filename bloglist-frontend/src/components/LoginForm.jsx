import { useState } from 'react'
import { useUserDispatch } from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom'
import loginService from '../services/login'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useUserDispatch()
  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService({ username, password })

      dispatch({ type: 'SET_USER', payload: user })

      window.localStorage.setItem(
        'loggedBlogAppUser',
        JSON.stringify(user)
      )

      setUsername('')
      setPassword('')

      navigate('/users')   // successful login → go to users page
    } catch (exception) {
      alert('Wrong credentials')
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <div>
        Username:
        <input
          type="text"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </div>

      <div>
        Password:
        <input
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </div>

      <button type="submit">Login</button>
    </form>
  )
}

export default LoginForm
