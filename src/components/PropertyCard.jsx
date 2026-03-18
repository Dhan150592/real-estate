import { Link } from 'react-router-dom'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <img
        src={property.image}
        alt={property.title}
        className="property-card-image"
        loading="lazy"
      />
      <div className="property-card-body">
        <h3>{property.title}</h3>
        <p className="muted">{property.location}</p>
        <p className="price">{formatCurrency(property.price)}</p>
        <div className="property-meta">
          <span>{property.bedrooms} Beds</span>
          <span>{property.area} sqft</span>
        </div>
        <Link to={`/property/${property.id}`} className="button primary">
          View Details
        </Link>
      </div>
    </article>
  )
}

export default PropertyCard
