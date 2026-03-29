import { useEffect, useRef } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PropertyDetails from './pages/PropertyDetails'
import UploadProperty from './pages/UploadProperty'
import AdminLayout from './pages/admin/AdminLayout'
import AdminHome from './pages/admin/AdminHome'
import AdminEnquiries from './pages/admin/AdminEnquiries'
import AdminProperties from './pages/admin/AdminProperties'
import AdminEditProperty from './pages/admin/AdminEditProperty'

function MainLayout() {
  const location = useLocation()
  const prevRef = useRef({ pathname: location.pathname, hash: location.hash })

  useEffect(() => {
    const prev = prevRef.current
    prevRef.current = { pathname: location.pathname, hash: location.hash }

    if (location.pathname !== '/') return

    if (location.hash) {
      const id = location.hash.slice(1)
      if (!id) return
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }

    if (prev.pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminHome />} />
        <Route path="upload-property" element={<UploadProperty />} />
        <Route path="properties" element={<AdminProperties />} />
        <Route path="properties/:id/edit" element={<AdminEditProperty />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/upload-property" element={<UploadProperty />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
