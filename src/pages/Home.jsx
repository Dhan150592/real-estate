import { useMemo, useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import SearchBox from '../components/SearchBox'
import properties from '../data/properties'

const defaultFilters = {
  location: '',
  minPrice: '',
  maxPrice: '',
}

function Home() {
  const [filters, setFilters] = useState(defaultFilters)
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleSearch = () => {
    setAppliedFilters(filters)
  }

  const handleReset = () => {
    setFilters(defaultFilters)
    setAppliedFilters(defaultFilters)
  }

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const locationMatch = property.location
        .toLowerCase()
        .includes(appliedFilters.location.toLowerCase().trim())
      const minPriceMatch =
        !appliedFilters.minPrice || property.price >= Number(appliedFilters.minPrice)
      const maxPriceMatch =
        !appliedFilters.maxPrice || property.price <= Number(appliedFilters.maxPrice)
      return locationMatch && minPriceMatch && maxPriceMatch
    })
  }, [appliedFilters])

  return (
    <>
      <section className="banner-section">
        <div className="banner-overlay">
          <h1>Find Your Dream Property</h1>
          <p>Explore modern homes and premium spaces in top cities.</p>
        </div>
      </section>

      <section className="container home-content">
        <SearchBox
          filters={filters}
          onChange={handleChange}
          onSearch={handleSearch}
          onReset={handleReset}
        />

        <section id="properties" className="listing-section">
          <div className="section-head">
            <h2>Featured Properties</h2>
            <p>{filteredProperties.length} property(s) found</p>
          </div>

          <div className="property-grid">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <p className="no-results">No properties match your search criteria.</p>
          )}
        </section>
      </section>
    </>
  )
}

export default Home
