import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatCategoryLabel } from '../../constants/propertyCategories'

export default function AdminProperties() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/properties')
      const text = await res.text()
      let data = null
      try {
        data = text ? JSON.parse(text) : null
      } catch {
        data = null
      }
      if (!res.ok) {
        throw new Error(data?.message || 'Could not load properties.')
      }
      setProperties(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e.message || 'Failed to load properties.')
      setProperties([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const patchAvailability = async (id, availability) => {
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ availability }),
      })
      const text = await res.text()
      let data = null
      try {
        data = text ? JSON.parse(text) : null
      } catch {
        data = null
      }
      if (!res.ok) {
        throw new Error(data?.message || 'Update failed.')
      }
      setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)))
    } catch (e) {
      setError(e.message || 'Could not update status.')
    } finally {
      setBusyId(null)
    }
  }

  const removeProperty = async (id, name) => {
    if (!window.confirm(`Delete “${name}”? This cannot be undone.`)) return
    setBusyId(id)
    setError('')
    try {
      const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' })
      const text = await res.text()
      let data = null
      try {
        data = text ? JSON.parse(text) : null
      } catch {
        data = null
      }
      if (!res.ok) {
        throw new Error(data?.message || 'Delete failed.')
      }
      setProperties((prev) => prev.filter((p) => p.id !== id))
    } catch (e) {
      setError(e.message || 'Could not delete property.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1>Properties</h1>
        <Link to="/admin" className="admin-back-link">
          ← Admin home
        </Link>
      </div>

      {loading && <p className="admin-muted">Loading…</p>}
      {error && <p className="admin-error">{error}</p>}

      {!loading && !error && properties.length === 0 && (
        <p className="admin-muted">No properties yet. Upload one from the admin menu.</p>
      )}

      {!loading && properties.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table admin-table-properties">
            <thead>
              <tr>
                <th>Name</th>
                <th>City</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Link to={`/property/${row.id}`} className="admin-inline-link">
                      {row.name}
                    </Link>
                  </td>
                  <td>{row.city}</td>
                  <td>{formatCategoryLabel(row.category)}</td>
                  <td>
                    {row.availability === false ? (
                      <span className="admin-badge admin-badge-sold">Sold out</span>
                    ) : (
                      <span className="admin-badge admin-badge-live">Available</span>
                    )}
                  </td>
                  <td className="admin-actions-cell">
                    <div className="admin-actions-row">
                      <Link to={`/admin/properties/${row.id}/edit`} className="admin-action-link">
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="admin-action-btn"
                        disabled={busyId === row.id}
                        onClick={() => patchAvailability(row.id, !row.availability)}
                      >
                        {row.availability === false ? 'Mark available' : 'Mark sold out'}
                      </button>
                      <button
                        type="button"
                        className="admin-action-btn admin-action-danger"
                        disabled={busyId === row.id}
                        onClick={() => removeProperty(row.id, row.name)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
