import { useState } from 'react'

const initialForm = {
  name: '',
  mobile: '',
  message: '',
}

function EnquiryModal({ isOpen, onClose, propertyTitle }) {
  const [formData, setFormData] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Enquiry submitted:', {
      ...formData,
      property: propertyTitle,
    })
    setSubmitted(true)
    setFormData(initialForm)
  }

  const handleClose = () => {
    setSubmitted(false)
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
            <button type="submit" className="button primary">
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default EnquiryModal
