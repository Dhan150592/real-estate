import { useState } from 'react'

const initialForm = {
  name: '',
  mobile: '',
  message: '',
}

function EnquiryModal({ isOpen, onClose, propertyTitle, propertyId }) {
  const [formData, setFormData] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (!isOpen) return null

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          propertyTitle,
          propertyId,
        }),
      })

      const rawResponse = await response.text()
      let data = null

      try {
        data = rawResponse ? JSON.parse(rawResponse) : null
      } catch {
        data = null
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            'Failed to submit enquiry. Please ensure backend is running and API route is available.'
        )
      }

      setSubmitted(true)
      setFormData(initialForm)
    } catch (error) {
      setErrorMessage(error.message || 'Failed to submit enquiry.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    setErrorMessage('')
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={handleClose}
          aria-label="Close enquiry modal"
        >
          X
        </button>
        <h3>Enquiry Form</h3>
        <p className="muted">Property: {propertyTitle}</p>

        {submitted ? (
          <p className="success-message">
            Thank you! Your enquiry has been submitted successfully.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="enquiry-form">
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              required
            />
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows="4"
              required
            />
            <button type="submit" className="button primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default EnquiryModal
