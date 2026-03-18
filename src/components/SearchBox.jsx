function SearchBox({ filters, onChange, onSearch, onReset }) {
  return (
    <section className="search-box">
      <h2>Search Properties</h2>
      <div className="search-grid">
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={onChange}
          placeholder="Location"
        />
        <input
          type="number"
          min="0"
          name="minPrice"
          value={filters.minPrice}
          onChange={onChange}
          placeholder="Min Price"
        />
        <input
          type="number"
          min="0"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={onChange}
          placeholder="Max Price"
        />
        <button type="button" className="button primary" onClick={onSearch}>
          Search
        </button>
      </div>
      <button
        type="button"
        className="button secondary search-reset-btn"
        onClick={onReset}
      >
        Reset
      </button>
    </section>
  )
}

export default SearchBox
