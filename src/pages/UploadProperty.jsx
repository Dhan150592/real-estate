import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DEFAULT_PROPERTY_CATEGORY, PROPERTY_CATEGORY_OPTIONS } from '../constants/propertyCategories'
import { PROPERTY_SUBCATEGORY_OPTIONS } from '../constants/propertySubcategories'

const initialFormState = {
  name: '',
  city: '',
  subCategory: '1 BHK',
  category: DEFAULT_PROPERTY_CATEGORY,
  sqft: '',
  description: '',
}

function UploadProperty() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const [formValues, setFormValues] = useState(initialFormState)
  const [imageFile, setImageFile] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!imageFile) {
      setErrorMessage('Please select an image before submitting.')
      return
    }

    setIsSubmitting(true)

    try {
      const payload = new FormData()
      payload.append('name', formValues.name)
      payload.append('city', formValues.city)
      payload.append('subCategory', formValues.subCategory)
      payload.append('category', formValues.category)
      payload.append('sqft', formValues.sqft)
      payload.append('description', formValues.description)
      payload.append('image', imageFile)

      const response = await fetch('/api/properties', {
        method: 'POST',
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
        throw new Error(data?.message || 'Property upload failed.')
      }

      setSuccessMessage('Property uploaded successfully.')
      setFormValues(initialFormState)
      setImageFile(null)
      event.target.reset()
    } catch (error) {
      setErrorMessage(error.message || 'Something went wrong while uploading.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="container upload-page">
      <div className="upload-card">
        {isAdminRoute && (
          <p className="admin-upload-back">
            <Link to="/admin">← Admin home</Link>
          </p>
        )}
        <h1>Upload Property</h1>
        <p className="muted">Add a new property with image and key details.</p>

        {successMessage && <p className="success-message">{successMessage}</p>}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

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
            <input
              type="text"
              name="city"
              value={formValues.city}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Property Sub Category
            <select
              name="subCategory"
              value={formValues.subCategory}
              onChange={handleChange}
              required
            >
              {PROPERTY_SUBCATEGORY_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <label>
            Property Category
            <select
              name="category"
              value={formValues.category}
              onChange={handleChange}
              required
            >
              {PROPERTY_CATEGORY_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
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
            <textarea
              name="description"
              value={formValues.description}
              onChange={handleChange}
              rows={4}
            />
          </label>

          <label>
            Image Upload
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </label>

          <button type="submit" className="button primary" disabled={isSubmitting}>
            {isSubmitting ? 'Uploading...' : 'Upload Property'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default UploadProperty
