import { Link, useLocation } from 'react-router-dom'

export default function NavLink({ to, children }) {
  const location = useLocation()
  const active = location.pathname === to
  return (
    <Link to={to} className={`nav-link ${active ? 'active' : ''}`}>
      {children}
    </Link>
  )
}