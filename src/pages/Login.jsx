import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isFormValid = email.trim() && password.trim()

  function handleSubmit(event) {
    event.preventDefault()

    if (!isFormValid) {
      return
    }

    navigate('/account')
  }

  return (
    <div className="mobile-container">
      <h1>Signin to your PopX account</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter email address"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          placeholder="Enter password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button
          type="submit"
          className={isFormValid ? 'primary-btn' : 'disabled-btn'}
          disabled={!isFormValid}
        >
          Login
        </button>
      </form>
    </div>
  )
}
