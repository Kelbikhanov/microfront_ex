import NavLink from './NavLink'

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-logo">μFront</span>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/front-one">Front One</NavLink>
        <NavLink to="/front-two">Front Two</NavLink>
      </div>
    </nav>
  )
}