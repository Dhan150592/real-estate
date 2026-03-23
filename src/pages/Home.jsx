import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EnquiryModal from '../components/EnquiryModal'

const DEFAULT_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'

function Home() {
  const [properties, setProperties] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const response = await fetch('/api/properties')
        if (!response.ok) {
          setProperties([])
          setIsLoading(false)
          return
        }

        const data = await response.json()
        setProperties(Array.isArray(data) ? data : [])
      } catch {
        setProperties([])
      } finally {
        setIsLoading(false)
      }
    }

    loadProperties()
  }, [])

  return (
    <>
      <section className="banner-section">
        <div className="banner-overlay">
          <h1>Find Your Dream Property</h1>
          <p>Explore modern homes and premium spaces in top cities.</p>
        </div>
      </section>

      <section className="container home-content properties-content">
        <section id="properties" className="listing-section">
          <div className="section-head">
            <h2>Properties</h2>
            <p>{isLoading ? 'Loading properties...' : `${properties.length} property(s) found`}</p>
          </div>

          <div className="property-list">
            {isLoading &&
              Array.from({ length: 3 }).map((_, index) => (
                <article key={`skeleton-${index}`} className="property-list-card skeleton-card">
                  <div className="property-list-image-wrap skeleton-block skeleton-image" />
                  <div className="property-list-content">
                    <div className="skeleton-block skeleton-title" />
                    <div className="skeleton-block skeleton-text" />
                    <div className="property-fact-grid">
                      <div className="property-fact skeleton-fact">
                        <div className="skeleton-block skeleton-text" />
                      </div>
                      <div className="property-fact skeleton-fact">
                        <div className="skeleton-block skeleton-text" />
                      </div>
                    </div>
                    <div className="property-list-actions">
                      <div className="skeleton-block skeleton-button" />
                    </div>
                  </div>
                </article>
              ))}

            {!isLoading &&
              properties.map((property, index) => (
                <article
                  key={property.id}
                  className="property-list-card animate-in"
                  style={{ animationDelay: `${Math.min(index * 70, 420)}ms` }}
                >
                  <div className="property-list-image-wrap">
                    <img
                      src={
                        property.imageUrl
                          ? `http://localhost:3000${property.imageUrl}`
                          : DEFAULT_PROPERTY_IMAGE
                      }
                      alt={property.name}
                      className="property-card-image property-card-image-contain"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null
                        event.currentTarget.src = DEFAULT_PROPERTY_IMAGE
                      }}
                    />
                  </div>

                  <div className="property-list-content">
                    <div className="property-list-head">
                      <h3>{property.name}</h3>
                      <span className="property-type-badge">{property.category}</span>
                    </div>
                    <div className="property-badge-row">
                      <span className="trust-badge">Verified</span>
                      <span className="trust-badge secondary">
                        {new Date(property.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                          ? 'Recently Posted'
                          : 'Listed'}
                      </span>
                    </div>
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

                    <div className="property-fact-grid">
                      <div className="property-fact">
                        <span className="fact-label">
                          <span className="mini-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                              <path
                                d="M4 8h16M8 4v8m8-8v8M4 12h16v8H4z"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          Type
                        </span>
                        <span className="fact-value">{property.subCategory}</span>
                      </div>
                      <div className="property-fact">
                        <span className="fact-label">
                          <span className="mini-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                              <path
                                d="M4 7h16M4 17h16M7 4v16M17 4v16"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          Area
                        </span>
                        <span className="fact-value">{property.sqft} sqft</span>
                      </div>
                    </div>

                    {property.description && (
                      <p className="muted property-list-description">{property.description}</p>
                    )}

                    <div className="property-list-actions">
                      <Link to={`/property/${property.id}`} className="button primary">
                        Details
                      </Link>
                      <button
                        type="button"
                        className="button secondary"
                        onClick={() => {
                          setSelectedProperty(property)
                          setIsEnquiryOpen(true)
                        }}
                      >
                        Enquiry
                      </button>
                    </div>
                  </div>
                </article>
              ))}
          </div>

          {!isLoading && properties.length === 0 && (
            <div className="empty-state">
              <h3>No properties available</h3>
              <p>Add a new listing from the upload page to get started.</p>
              <Link to="/upload-property" className="button primary">
                Upload Property
              </Link>
            </div>
          )}
        </section>
      </section>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        propertyTitle={selectedProperty?.name || ''}
        propertyId={selectedProperty?.id}
      />
    </>
  )
}

export default Home
