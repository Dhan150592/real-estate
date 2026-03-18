import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const DEFAULT_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'

function Home() {
  const [properties, setProperties] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const response = await fetch('/api/properties')
        if (!response.ok) {
          setProperties([])
          return
        }

        const data = await response.json()
        setProperties(Array.isArray(data) ? data : [])
      } catch {
        setProperties([])
      }
    }

    loadProperties()
  }, [])

  const filteredProperties = useMemo(() => {
    if (activeCategory === 'All') {
      return properties
    }

    return properties.filter((property) => property.category === activeCategory)
  }, [activeCategory, properties])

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
            <p>{filteredProperties.length} property(s) found</p>
          </div>

          <div className="listing-toolbar">
            {['All', 'Villa', 'Apartment', 'Land'].map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="property-list">
            {filteredProperties.map((property) => (
              <article key={property.id} className="property-list-card">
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
                  <p className="muted">{property.city}</p>

                  <div className="property-fact-grid">
                    <div className="property-fact">
                      <span className="fact-label">Type</span>
                      <span className="fact-value">{property.subCategory}</span>
                    </div>
                    <div className="property-fact">
                      <span className="fact-label">Area</span>
                      <span className="fact-value">{property.sqft} sqft</span>
                    </div>
                  </div>

                  {property.description && (
                    <p className="muted property-list-description">{property.description}</p>
                  )}

                  <div className="property-list-actions">
                    <Link to={`/property/${property.id}`} className="button primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <p className="no-results">No properties available for this category.</p>
          )}
        </section>
      </section>
    </>
  )
}

export default Home
