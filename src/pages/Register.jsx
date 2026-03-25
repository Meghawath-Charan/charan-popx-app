import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()

  return (
    <div className="mobile-container">
      <h1>Create your PopX account</h1>

      <input placeholder="Full Name" />
      <input placeholder="Phone number" />
      <input placeholder="Email address" />
      <input placeholder="Password" />
      <input placeholder="Company name" />

      <div className="radio-group">
        <label><input type="radio" name="agency" defaultChecked /> Yes</label>
        <label><input type="radio" name="agency" /> No</label>
      </div>

      <button className="primary-btn bottom-btn" onClick={() => navigate('/account')}>
        Create Account
      </button>
    </div>
  )
}