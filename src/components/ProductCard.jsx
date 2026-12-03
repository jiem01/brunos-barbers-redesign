import { formatPhp } from '../utils/format.js'

function ProductCard({ product }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column p-4">
        <p className="text-uppercase small fw-bold text-secondary mb-2">
          {product.category}
        </p>
        <h3 className="h5 fw-bold mb-2">{product.name}</h3>
        <p className="text-secondary flex-grow-1 mb-4">
          {product.description}
        </p>
        <div className="border-top pt-3">
          <span className="fw-bold fs-5">{formatPhp(product.pricePhp)}</span>
          <p className="text-secondary small mb-0 mt-2">
            Verified on official site — no official product photo used
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
