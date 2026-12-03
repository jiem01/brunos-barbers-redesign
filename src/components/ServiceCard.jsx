import { formatPhp } from '../utils/format.js'

function ServiceCard({ service }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column p-4">
        <h3 className="h5 fw-bold mb-2">{service.name}</h3>
        <p className="text-secondary flex-grow-1 mb-4">
          {service.description}
        </p>
        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <span className="fw-bold fs-5">{formatPhp(service.pricePhp)}</span>
          <span className="text-secondary small">
            {service.durationMinutes} mins
          </span>
        </div>
        <p className="text-secondary small mb-0 mt-2">
          {service.verified ? 'Verified on official site' : 'Demo sample price'}
        </p>
      </div>
    </div>
  )
}

export default ServiceCard
