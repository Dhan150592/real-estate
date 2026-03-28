import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return iso
  }
}

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch('/api/enquiries')
        const text = await res.text()
        let data = null
        try {
          data = text ? JSON.parse(text) : null
        } catch {
          data = null
        }
        if (!res.ok) {
          throw new Error(data?.message || 'Could not load enquiries.')
        }
        if (!cancelled) {
          setEnquiries(Array.isArray(data) ? data : [])
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Failed to load enquiries.')
          setEnquiries([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1>Enquiries</h1>
        <Link to="/admin" className="admin-back-link">
          ← Admin home
        </Link>
      </div>

      {loading && <p className="admin-muted">Loading…</p>}
      {error && <p className="admin-error">{error}</p>}

      {!loading && !error && enquiries.length === 0 && (
        <p className="admin-muted">No enquiries yet.</p>
      )}

      {!loading && enquiries.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Property</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((row) => (
                <tr key={row.id}>
                  <td>{formatDate(row.createdAt)}</td>
                  <td>{row.name}</td>
                  <td>
                    <a href={`tel:${row.mobile}`}>{row.mobile}</a>
                  </td>
                  <td>
                    {row.propertyTitle}
                    {row.propertyId != null && (
                      <>
                        {' '}
                        <Link to={`/property/${row.propertyId}`} className="admin-inline-link">
                          (#{row.propertyId})
                        </Link>
                      </>
                    )}
                  </td>
                  <td className="admin-table-message">{row.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
