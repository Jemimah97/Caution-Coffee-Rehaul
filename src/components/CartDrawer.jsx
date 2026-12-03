function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onProceedCheckout,
  checkoutMessage,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const formatPeso = (amount) =>
    new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(amount);

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)', zIndex: 1055 }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="h-100 bg-dark text-white border-start border-secondary d-flex flex-column justify-content-between p-4"
        style={{ width: '100%', maxWidth: '420px' }}
      >
        {/* Drawer Header */}
        <div className="d-flex justify-content-between align-items-center pb-3 border-bottom border-secondary">
          <h5 className="text-uppercase fw-bold mb-0" style={{ letterSpacing: '0.08em' }}>
            Shopping Cart
          </h5>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-outline-warning fw-bold"
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow-1 overflow-auto py-3">
          {checkoutMessage && (
            <div className="alert alert-warning text-dark small mb-3" role="alert">
              {checkoutMessage}
            </div>
          )}

          {items.length === 0 ? (
            <p className="text-white-50 small mb-0">
              Your cart is currently empty. 
            </p>
          ) : (
            <div className="d-grid gap-3">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="p-3 border border-secondary"
                  style={{ backgroundColor: '#181818' }}
                >
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                    <div className="fw-bold small">{item.name}</div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartKey)}
                      className="btn btn-link btn-sm text-white-50 p-0 text-decoration-none"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="small text-white-50 mb-2">
                    {item.size} &bull; {item.category}
                  </div>

                  <div className="d-flex justify-content-between align-items-center gap-2">
                    <span className="small fw-bold text-warning">
                      {formatPeso(item.price * item.qty)}
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        onUpdateQty(item.cartKey, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="form-control form-control-sm bg-black text-white border-secondary text-center"
                      style={{ width: '72px' }}
                      aria-label={`Quantity for ${item.name}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="pt-3 border-top border-secondary">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="fw-bold">Subtotal</span>
            <span className="fw-bold text-warning">{formatPeso(subtotal)}</span>
          </div>
          <p className="small text-white-50 mb-3">
            Taxes and delivery/pickup arranged upon checkout inquiry.
          </p>
          <button
            type="button"
            onClick={onProceedCheckout || onCheckout}
            disabled={items.length === 0}
            className="btn btn-caution w-100 py-2"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;