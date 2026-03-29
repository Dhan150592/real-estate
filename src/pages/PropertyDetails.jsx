import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EnquiryModal from '../components/EnquiryModal'
import { PropertyDisplayImage } from '../components/PropertyDisplayImage'
import { formatCategoryLabel } from '../constants/propertyCategories'
import { shouldShowSubCategoryOnSite } from '../constants/propertySubcategories'

function PropertyDetails() {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const loadProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${id}`)
        if (response.ok) {
          const data = await response.json()
          setProperty(data)
          return
        }

        // Fallback when backend runs without /properties/:id route
        const listResponse = await fetch('/api/properties')
        if (!listResponse.ok) {
          setProperty(null)
          return
        }

        const listData = await listResponse.json()
        const matchedProperty = Array.isArray(listData)
          ? listData.find((item) => item.id === Number(id))
          : null
        setProperty(matchedProperty || null)
      } catch {
        setProperty(null)
      } finally {
        setIsLoading(false)
      }
    }

    loadProperty()
  }, [id])

  if (isLoading) {
    return (
      <section className="container details-page">
        <h2>Loading property details...</h2>
      </section>
    )
  }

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

  const isSoldOut = property.availability === false
  const showSubCategory = shouldShowSubCategoryOnSite(property.subCategory)

  return (
    <section className="container details-page">
      <div className="details-grid">
        <div className="details-images">
          <div className="details-image-overlay-host">
            <PropertyDisplayImage
              imageUrl={property.imageUrl}
              alt={property.name}
              imgClassName="details-image"
              loading="eager"
            />
            {isSoldOut && (
              <div className="sold-out-watermark sold-out-watermark--large" role="img" aria-label="Sold out">
                Sold out
              </div>
            )}
          </div>
        </div>

        <div className="details-info">
          <h1>{property.name}</h1>
          {isSoldOut && <p className="details-sold-banner">This property is sold out.</p>}
          <p className="price">{formatCategoryLabel(property.category)}</p>
          <p className="muted meta-with-icon">
            <span className="mini-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            {property.city}
          </p>
          <ul className="details-list">
            {showSubCategory && <li>Type: {property.subCategory}</li>}
            <li>Area: {property.sqft} sqft</li>
            <li>Posted Date: {new Date(property.createdAt).toLocaleDateString()}</li>
          </ul>
          <p>{property.description || 'No description available.'}</p>

          <div className="details-actions">
            <button
              type="button"
              className="button primary"
              disabled={isSoldOut}
              title={isSoldOut ? 'This property is sold out' : undefined}
              onClick={() => {
                if (!isSoldOut) setIsModalOpen(true)
              }}
            >
              Send Enquiry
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
        propertyTitle={property.name}
        propertyId={property.id}
      />
    </section>
  )
}

export default PropertyDetails
