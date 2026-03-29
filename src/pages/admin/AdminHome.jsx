import { Link } from 'react-router-dom'

const cards = [
  {
    title: 'Properties',
    description: 'List, edit, delete, and mark listings as sold out.',
    to: '/admin/properties',
  },
  {
    title: 'Upload property',
    description: 'Add a new listing with image and details.',
    to: '/admin/upload-property',
  },
  {
    title: 'View enquiries',
    description: 'See messages submitted from the property site.',
    to: '/admin/enquiries',
  },
]

export default function AdminHome() {
  return (
    <div className="admin-dashboard">
      <h1 className="admin-dashboard-title">Admin</h1>
      <p className="admin-dashboard-sub">Choose an action</p>
      <div className="admin-card-grid">
        {cards.map((card) => (
          <Link key={card.to} to={card.to} className="admin-card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
