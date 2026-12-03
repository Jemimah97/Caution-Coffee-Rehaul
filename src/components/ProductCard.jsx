import { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const sizes = product.sizeOptions && product.sizeOptions.length > 0
    ? product.sizeOptions
    : ['Standard'];

  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const formattedPrice = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(product.price);

  function handleAdd() {
    if (typeof onAddToCart === 'function') {
      onAddToCart(product, selectedSize);
    }
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="card h-100 bg-dark text-white border border-secondary shadow-sm">
      <div
        className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom border-secondary"
        style={{ backgroundColor: '#191919' }}
      >
        <span className="badge text-bg-warning text-dark">{product.category}</span>
        <span className="fw-bold text-warning">{formattedPrice}</span>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold mb-1">{product.name}</h5>
        <p className="small text-white-50 mb-2">{product.originOrSpec}</p>
        <p className="card-text small text-light opacity-75 flex-grow-1">{product.summary}</p>

        {product.specs && (
          <div className="small text-white-50 border-top border-secondary pt-2 mb-3">
            <div><strong className="text-white">Process:</strong> {product.specs.process}</div>
            <div><strong className="text-white">Elevation:</strong> {product.specs.elevation}</div>
            <div><strong className="text-white">Notes:</strong> {product.specs.tasteNotes}</div>
          </div>
        )}

        <div className="mb-3">
          <label htmlFor={`size-${product.id}`} className="form-label small text-white-50 mb-1">
            Option / Size
          </label>
          <select
            id={`size-${product.id}`}
            className="form-select form-select-sm bg-black text-white border-secondary"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
          >
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-sm btn-caution w-100"
        >
          {justAdded ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;