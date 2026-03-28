import { Link, Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="admin-root">
      <header className="admin-topbar">
        <Link to="/admin" className="admin-topbar-brand">
          Admin
        </Link>
        <nav className="admin-topbar-nav">
          <Link to="/">Back to site</Link>
        </nav>
      </header>
      <div className="admin-body">
        <Outlet />
      </div>
    </div>
  )
}
