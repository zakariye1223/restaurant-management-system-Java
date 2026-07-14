import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import BrandMark from './BrandMark'

const links = [
  { to: '/', label: 'Guud' },
  { to: '/orders', label: 'Dalabyada' },
  { to: '/tables', label: 'Miisaska' },
  { to: '/reservations', label: 'Ballan-qaadyada' },
  { to: '/menu', label: 'Menu-ga' },
  { to: '/categories', label: 'Qaybaha' },
]

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) return null

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <BrandMark className="brand-mark" />
          <span className="brand-name">
            The <span>Line</span>
          </span>
        </NavLink>
        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="nav-user">
          <span className="nav-user-name">
            Iska diiwaan gashan: <b>{user?.username}</b>
          </span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
            Ka bax
          </button>
        </div>
      </div>
    </nav>
  )
}
