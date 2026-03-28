import { NavLink, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/', isHome: true },
  { label: 'Properties', to: '/#properties' },
  { label: 'Contact', to: '/#contact' },
]

function scrollHomeFromSamePage(navigate, location) {
  if (location.pathname === '/') {
    if (location.hash) {
      navigate('/', { replace: true })
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function Header() {
  const location = useLocation()
  const navigate = useNavigate()

  const homeClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault()
      scrollHomeFromSamePage(navigate, location)
    }
  }

  return (
    <header className="site-header">
      <div className="container header-content">
        <NavLink to="/" className="logo" onClick={homeClick}>
          <img
            src={`${import.meta.env.BASE_URL}eesa-logo.png`}
            alt="Eesa Builders logo"
            className="logo-image"
          />
          <span>Eesa Builders</span>
        </NavLink>
        <nav className="main-nav">
          {navItems.map((item) =>
            item.isHome ? (
              <NavLink
                key={item.label}
                to="/"
                end
                className={({ isActive }) =>
                  ['nav-link', isActive && !location.hash ? 'active' : ''].filter(Boolean).join(' ')
                }
                onClick={homeClick}
              >
                {item.label}
              </NavLink>
            ) : (
              <NavLink key={item.label} to={item.to} className="nav-link">
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
