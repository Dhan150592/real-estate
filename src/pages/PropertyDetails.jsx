import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EnquiryModal from '../components/EnquiryModal'
import properties from '../data/properties'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function PropertyDetails() {
  const { id } = useParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const property = properties.find((item) => item.id === Number(id))

  if (!property) {
    return (
      <section className="container details-page">
        <h2>Property not found</h2>
        <Link to="/" className="button primary">
          Back to Home
        </Link>
      </section>
    )
  }

  return (
    <section className="container details-page">
      <div className="details-grid">
        <div className="details-images">
          {property.images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${property.title} ${index + 1}`}
              className="details-image"
            />
          ))}
        </div>

        <div className="details-info">
          <h1>{property.title}</h1>
          <p className="price">{formatCurrency(property.price)}</p>
          <p className="muted">{property.location}</p>
          <ul className="details-list">
            <li>Bedrooms: {property.bedrooms}</li>
            <li>Bathrooms: {property.bathrooms}</li>
            <li>Area: {property.area} sqft</li>
          </ul>
          <p>{property.description}</p>

          <div className="details-actions">
            <button
              type="button"
              className="button primary"
              onClick={() => setIsModalOpen(true)}
            >
              Enquiry
            </button>
            <Link to="/" className="button secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        propertyTitle={property.title}
      />
    </section>
  )
}

export default PropertyDetails
