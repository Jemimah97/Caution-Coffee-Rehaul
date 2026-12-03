import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-black text-white border-top border-secondary pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row gy-4 align-items-start">
          <div className="col-lg-5">
            <div className="caution-accent-bar mb-3" />
            <h5 className="text-uppercase fw-bold mb-2">Caution Coffee &amp; Supply</h5>
            <p className="text-white-50 small mb-0">
              Cafe, roastery, equipment, and supply hub along Angeles-Magalang Rd,
              Pulung Cacutud, Angeles City, Pampanga.
            </p>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="text-uppercase small fw-bold text-warning mb-3">Navigation</h6>
            <div className="d-flex flex-column gap-2 small">
              <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
              <Link to="/catalog" className="text-white-50 text-decoration-none">Catalog</Link>
              <Link to="/services" className="text-white-50 text-decoration-none">Services</Link>
              <Link to="/about" className="text-white-50 text-decoration-none">About Us</Link>
              <Link to="/contact" className="text-white-50 text-decoration-none">Contact Us</Link>
            </div>
          </div>

          <div className="col-6 col-lg-4">
            <h6 className="text-uppercase small fw-bold text-warning mb-3">Location &amp; Hours</h6>
            <p className="small text-white-50 mb-1">
              Angeles-Magalang Rd, Pulung Cacutud, Angeles City, Pampanga
            </p>
            <p className="small text-white-50 mb-0">
              Open Daily &bull; 8:00 AM – 8:00 PM
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small text-white-50 gap-2">
          <span>&copy; 2026 Caution Coffee &amp; Supply</span>
          <span>SPA Rehaul &bull; React &amp; Bootswatch Sandstone</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;