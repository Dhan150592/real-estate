import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/' },
  { label: 'Contact', to: '/#contact' },
]

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <NavLink to="/" className="logo">
          <img
            src={`${import.meta.env.BASE_URL}eesa-logo.png`}
            alt="Eesa Builders logo"
            className="logo-image"
          />
          <span>Eesa Builders</span>
        </NavLink>
        <nav className="main-nav">
          {navItems.map((item) => (
            <NavLink key={item.label} to={item.to} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
