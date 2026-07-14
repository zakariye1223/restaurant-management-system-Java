import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { extractErrorMessage } from '../api/client'
import BrandMark from '../components/BrandMark'

const emptyForm = {
  username: '',
  email: '',
  password: '',
  fullName: '',
  phoneNumber: '',
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const res = await register(form)
      setSuccess(res?.message || 'Diiwaan gelinta way guulaysatay. Hadda gal.')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(extractErrorMessage(err, 'Diiwaan gelintu way fashilantay.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <BrandMark className="brand-mark" />
          <h1>Iska diiwaan geli</h1>
          <p>Samee account si aad u bilowdo shaqada</p>
        </div>
        <div className="auth-panel">
          {error && <div className="form-error">{error}</div>}
          {success && (
            <div className="form-error" style={{ borderColor: 'var(--accent-herb)', color: 'var(--accent-herb)', background: 'rgba(127,160,110,0.12)' }}>
              {success}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input id="username" name="username" value={form.username} onChange={handleChange} required minLength={3} />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fullName">Magaca oo dhan</label>
                <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="phoneNumber">Telefoon</label>
                <input id="phoneNumber" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="btn btn-fire" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Waa la abuurayaa…' : 'Abuur account'}
            </button>
          </form>
        </div>
        <p className="auth-switch">
          Account ma haysataa? <Link to="/login">Gal</Link>
        </p>
      </div>
    </div>
  )
}
