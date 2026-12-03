import { useState } from 'react';

function CheckoutView({ items, onBackToCart, onCompleteOrder }) {
  const [contact, setContact] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('Ship');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [barangay, setBarangay] = useState('');
  const [city, setCity] = useState('Angeles City');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PayPal');
  const [billingSame, setBillingSame] = useState(true);
  const [addTip, setAddTip] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingFee = deliveryMethod === 'Ship' && items.length > 0 ? 150 : 0;
  const tipAmount = addTip ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + shippingFee + tipAmount;

  const formatPeso = (amount) =>
    new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(amount);

  function handlePayNow(event) {
    event.preventDefault();
    if (items.length === 0) return;
    setOrderPlaced(true);
    if (typeof onCompleteOrder === 'function') {
      onCompleteOrder({
        contact,
        deliveryMethod,
        paymentMethod,
        total,
      });
    }
  }

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 overflow-auto caution-panel-dark text-white py-4"
      style={{ zIndex: 1060 }}
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="container">
        {/* Top Bar */}
        <div className="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom border-secondary">
          <div className="d-flex align-items-center gap-2">
            <span
              className="d-inline-flex align-items-center justify-content-center fw-bold text-dark"
              style={{
                width: '30px',
                height: '30px',
                backgroundColor: '#f5b700',
                borderRadius: '4px',
              }}
            >
              !
            </span>
            <span className="fw-bold text-uppercase" style={{ letterSpacing: '0.08em' }}>
              Caution Coffee &amp; Supply &bull; Checkout
            </span>
          </div>
          <button
            type="button"
            onClick={onBackToCart}
            className="btn btn-sm btn-outline-warning"
          >
            Back to Cart
          </button>
        </div>

        {orderPlaced ? (
          <div className="card bg-dark text-white border border-warning p-4">
            <div className="caution-accent-bar mb-3" />
            <h4 className="fw-bold mb-2">Order Summary Prepared</h4>
            <p className="text-white-50 mb-3">
              Thank you{firstName ? `, ${firstName}` : ''}. Your {deliveryMethod.toLowerCase()}{' '}
              order via <strong>{paymentMethod}</strong> ({formatPeso(total)}) has been recorded
              locally for Caution Coffee &amp; Supply.
            </p>
            <div>
              <button
                type="button"
                onClick={onBackToCart}
                className="btn btn-caution px-4 py-2"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePayNow} className="row g-4">
            {/* Left Column: Contact, Delivery, Payment, Billing, Tip */}
            <div className="col-lg-7 d-grid gap-4">
              <div className="card bg-dark text-white border border-secondary p-4">
                <h5 className="fw-bold mb-3">Contact</h5>
                <input
                  type="text"
                  className="form-control bg-black text-white border-secondary mb-2"
                  placeholder="Email or mobile phone number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                />
                <div className="form-check small text-white-50">
                  <input
                    id="newsOffers"
                    type="checkbox"
                    className="form-check-input"
                  />
                  <label htmlFor="newsOffers" className="form-check-label">
                    Email me with news and offers
                  </label>
                </div>
              </div>

              <div className="card bg-dark text-white border border-secondary p-4">
                <h5 className="fw-bold mb-3">Delivery</h5>
                <div className="btn-group mb-3" role="group" aria-label="Delivery method">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('Ship')}
                    className={`btn btn-sm ${
                      deliveryMethod === 'Ship' ? 'btn-caution' : 'btn-outline-light'
                    }`}
                  >
                    Ship
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('Pickup')}
                    className={`btn btn-sm ${
                      deliveryMethod === 'Pickup' ? 'btn-caution' : 'btn-outline-light'
                    }`}
                  >
                    Pickup (Pulung Cacutud, Angeles)
                  </button>
                </div>

                <div className="row g-2">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="Last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="Address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="Barangay"
                      value={barangay}
                      onChange={(e) => setBarangay(e.target.value)}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="card bg-dark text-white border border-secondary p-4">
                <h5 className="fw-bold mb-1">Payment</h5>
                <p className="small text-white-50 mb-3">
                  Select preferred payment option for Caution Coffee and Supply.
                </p>

                <div className="d-grid gap-2 mb-3">
                  {['PayPal', 'Secure Payments via PayMongo', 'Pay at the Store'].map(
                    (method) => (
                      <label
                        key={method}
                        className="d-flex align-items-center gap-2 p-3 border border-secondary rounded"
                        style={{
                          backgroundColor: paymentMethod === method ? '#1d1a10' : '#141414',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                        />
                        <span className="small fw-semibold">{method}</span>
                      </label>
                    )
                  )}
                </div>

                <h6 className="fw-bold mb-2">Billing address</h6>
                <div className="d-grid gap-2 mb-3 small">
                  <label className="d-flex align-items-center gap-2">
                    <input
                      type="radio"
                      name="billingAddress"
                      checked={billingSame}
                      onChange={() => setBillingSame(true)}
                    />
                    <span>Same as shipping address</span>
                  </label>
                  <label className="d-flex align-items-center gap-2">
                    <input
                      type="radio"
                      name="billingAddress"
                      checked={!billingSame}
                      onChange={() => setBillingSame(false)}
                    />
                    <span>Use a different billing address</span>
                  </label>
                </div>

                <h6 className="fw-bold mb-2">Add tip</h6>
                <div className="form-check small text-white-50 mb-3">
                  <input
                    id="addTipCheck"
                    type="checkbox"
                    className="form-check-input"
                    checked={addTip}
                    onChange={(e) => setAddTip(e.target.checked)}
                  />
                  <label htmlFor="addTipCheck" className="form-check-label">
                    Show your support for the team at Caution Coffee and Supply (5% tip)
                  </label>
                </div>

                <button type="submit" className="btn btn-caution w-100 py-2">
                  Pay now
                </button>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="col-lg-5">
              <div className="card caution-panel-charcoal text-white border border-secondary p-4">
                <h5 className="fw-bold mb-3">Order Summary</h5>

                {items.length === 0 ? (
                  <p className="small text-white-50">No items selected.</p>
                ) : (
                  <div className="d-grid gap-3 pb-3 mb-3 border-bottom border-secondary">
                    {items.map((item) => (
                      <div
                        key={item.cartKey}
                        className="d-flex justify-content-between align-items-start gap-2"
                      >
                        <div>
                          <div className="fw-bold small">
                            {item.name}{' '}
                            <span className="badge text-bg-warning text-dark ms-1">
                              {item.qty}
                            </span>
                          </div>
                          <div className="small text-white-50">{item.size}</div>
                        </div>
                        <div className="small fw-semibold text-warning">
                          {formatPeso(item.price * item.qty)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-white-50">Subtotal</span>
                  <span>{formatPeso(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-white-50">Shipping</span>
                  <span>{deliveryMethod === 'Pickup' ? 'Free (Pickup)' : formatPeso(shippingFee)}</span>
                </div>
                {addTip && (
                  <div className="d-flex justify-content-between small mb-2">
                    <span className="text-white-50">Tip (5%)</span>
                    <span>{formatPeso(tipAmount)}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between fw-bold pt-2 border-top border-secondary">
                  <span>Total</span>
                  <span className="text-warning">{formatPeso(total)}</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default CheckoutView;