import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PropertyDisplayImage } from '../../components/PropertyDisplayImage'
import {
  DEFAULT_PROPERTY_CATEGORY,
  PROPERTY_CATEGORY_OPTIONS,
} from '../../constants/propertyCategories'
import { PROPERTY_SUBCATEGORY_OPTIONS } from '../../constants/propertySubcategories'

const emptyForm = {
  name: '',
  city: '',
  subCategory: '1 BHK',
  category: DEFAULT_PROPERTY_CATEGORY,
  sqft: '',
  description: '',
  availability: true,
}

export default function AdminEditProperty() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formValues, setFormValues] = useState(emptyForm)
  const [imageFile, setImageFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [loadError, setLoadError] = useState('')
  const [currentImageUrl, setCurrentImageUrl] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setLoadError('')
      try {
        const res = await fetch(`/api/properties/${id}`)
        const text = await res.text()
        let data = null
        try {
          data = text ? JSON.parse(text) : null
        } catch {
          data = null
        }
        if (!res.ok) {
          throw new Error(data?.message || 'Property not found.')
        }
        if (!cancelled) {
          setFormValues({
            name: data.name ?? '',
            city: data.city ?? '',
            subCategory: data.subCategory ?? '1 BHK',
            category: data.category ?? DEFAULT_PROPERTY_CATEGORY,
            sqft: data.sqft != null ? String(data.sqft) : '',
            description: data.description ?? '',
            availability: data.availability !== false,
          })
          setCurrentImageUrl(data.imageUrl ?? '')
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError(e.message || 'Failed to load property.')
          setFormValues(emptyForm)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    setSuccessMessage('')

    setIsSubmitting(true)
    try {
      const payload = new FormData()
      payload.append('name', formValues.name)
      payload.append('city', formValues.city)
      payload.append('subCategory', formValues.subCategory)
      payload.append('category', formValues.category)
      payload.append('sqft', formValues.sqft)
      payload.append('description', formValues.description)
      payload.append('availability', formValues.availability ? 'true' : 'false')
      if (imageFile) {
        payload.append('image', imageFile)
      }

      const response = await fetch(`/api/properties/${id}`, {
        method: 'PUT',
        body: payload,
      })

      const rawResponse = await response.text()
      let data = null
      try {
        data = rawResponse ? JSON.parse(rawResponse) : null
      } catch {
        data = null
      }

      if (!response.ok) {
        throw new Error(data?.message || 'Update failed.')
      }

      setSuccessMessage('Property updated.')
      setImageFile(null)
      if (data?.imageUrl) {
        setCurrentImageUrl(data.imageUrl)
      }
      const fileInput = event.target.querySelector('input[type="file"]')
      if (fileInput) fileInput.value = ''
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="admin-page">
        <p className="admin-muted">Loading property…</p>
      </div>
    )
  }

  if (!loading && loadError) {
    return (
      <div className="admin-page">
        <p className="admin-error">{loadError}</p>
        <Link to="/admin/properties" className="admin-back-link">
          ← Back to properties
        </Link>
      </div>
    )
  }

  return (
    <section className="container upload-page admin-edit-property">
      <div className="upload-card">
        <p className="admin-upload-back">
          <Link to="/admin/properties">← Properties</Link>
        </p>
        <h1>Edit property</h1>
        <p className="muted">Update all fields. Leave image empty to keep the current photo.</p>

        {currentImageUrl && (
          <div className="admin-edit-preview">
            <p className="muted admin-edit-preview-label">Current image</p>
            <PropertyDisplayImage
              imageUrl={currentImageUrl}
              alt=""
              imgClassName="admin-edit-preview-img"
              loading="lazy"
            />
          </div>
        )}

        {successMessage && <p className="success-message">{successMessage}</p>}
        {submitError && <p className="error-message">{submitError}</p>}

        <form onSubmit={handleSubmit} className="upload-form">
          <label>
            Property Name
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            City
            <input type="text" name="city" value={formValues.city} onChange={handleChange} required />
          </label>

          <label>
            Property Sub Category
            <select name="subCategory" value={formValues.subCategory} onChange={handleChange} required>
              {PROPERTY_SUBCATEGORY_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
              {formValues.subCategory &&
                !PROPERTY_SUBCATEGORY_OPTIONS.includes(formValues.subCategory) && (
                  <option value={formValues.subCategory}>{formValues.subCategory}</option>
                )}
            </select>
          </label>

          <label>
            Property Category
            <select name="category" value={formValues.category} onChange={handleChange} required>
              {PROPERTY_CATEGORY_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
              {formValues.category &&
                !PROPERTY_CATEGORY_OPTIONS.some((o) => o.value === formValues.category) && (
                  <option value={formValues.category}>{formValues.category}</option>
                )}
            </select>
          </label>

          <label>
            SQFT Area
            <input
              type="number"
              name="sqft"
              min="1"
              value={formValues.sqft}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Description (optional)
            <textarea name="description" value={formValues.description} onChange={handleChange} rows={4} />
          </label>

          <label className="admin-checkbox-label">
            <input
              type="checkbox"
              checked={!formValues.availability}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, availability: !e.target.checked }))
              }
            />
            Mark as sold out
          </label>

          <label>
            Replace image (optional)
            <input type="file" name="image" accept="image/*" onChange={handleImageChange} />
          </label>

          <div className="admin-edit-actions">
            <button type="submit" className="button primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Save changes'}
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => navigate('/admin/properties')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
