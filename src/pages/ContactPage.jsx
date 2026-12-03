import { useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  inquiryType: 'Coffee Beans & Supplies',
  message: '',
};

function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedData(formData);
    setFormData(INITIAL_FORM);
  }

  return (
    <section className="py-5 caution-panel-dark">
      <div className="container">
        <SectionHeader
          eyebrow="Contact Us"
          title="Inquiries, Servicing & Bookings"
          subtitle="Reach out for beans, supplies, espresso machine leasing/servicing, wholesale, or mobile coffee bar events."
        />

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card bg-dark text-white border border-secondary">
              <div className="card-body p-4">
                {submittedData && (
                  <div className="alert alert-warning text-dark mb-4" role="alert">
                    <strong>Inquiry received!</strong> Thank you, {submittedData.fullName}. Your{' '}
                    <strong>{submittedData.inquiryType}</strong> note has been recorded locally for
                    review.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="d-grid gap-3">
                  <div>
                    <label htmlFor="fullName" className="form-label small text-white-50">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="form-label small text-white-50">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control bg-black text-white border-secondary"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiryType" className="form-label small text-white-50">
                      Inquiry Topic
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      className="form-select bg-black text-white border-secondary"
                      value={formData.inquiryType}
                      onChange={handleChange}
                    >
                      <option value="Coffee Beans & Supplies">Coffee Beans &amp; Supplies</option>
                      <option value="Equipment & Leasing">Equipment &amp; Leasing</option>
                      <option value="Maintenance & Calibration">Maintenance &amp; Calibration</option>
                      <option value="Wholesale & Consulting">Wholesale &amp; Consulting</option>
                      <option value="Mobile Coffee Bar Event">Mobile Coffee Bar Event</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="form-label small text-white-50">
                      Details / Notes
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      className="form-control bg-black text-white border-secondary"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your quantity, machine model, event date, or questions..."
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-caution py-2">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card caution-panel-charcoal text-white border border-secondary h-100">
              <div className="card-body p-4">
                <h5 className="fw-bold text-warning mb-3">Visit Caution Coffee &amp; Supply</h5>
                <p className="small text-white-50 mb-2">
                  <strong className="text-white">Location:</strong> Angeles-Magalang Rd, Pulung
                  Cacutud, Angeles City, Pampanga
                </p>
                <p className="small text-white-50 mb-2">
                  <strong className="text-white">Hours:</strong> Open Daily &bull; 8:00 AM – 8:00 PM
                </p>
                <p className="small text-white-50 mb-0">
                  <strong className="text-white">Current Site Reference:</strong>{' '}
                  cautioncoffeesupply.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;