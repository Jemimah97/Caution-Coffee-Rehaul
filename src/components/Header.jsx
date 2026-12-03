import { Link, useLocation } from 'react-router-dom';
import CautionLogo from './CautionLogo.jsx';

function Header({ cartCount = 0, onOpenCart }) {
  const { pathname } = useLocation();

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Catalog', to: '/catalog' },
    { label: 'Services', to: '/services' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="bg-black text-white border-bottom border-secondary sticky-top">
      <div className="container py-3 d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        <CautionLogo to="/" showText={true} size={34} />

        <div className="d-flex flex-wrap justify-content-center align-items-center gap-2">
          {links.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`btn btn-sm px-3 text-decoration-none ${
                  active ? 'btn-caution' : 'btn-outline-light'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={onOpenCart}
            className="btn btn-sm p-1 border-0 bg-transparent position-relative d-inline-flex align-items-center justify-content-center"
            style={{ color: '#f5b700' }}
            aria-label="Open shopping cart"
            title="Shopping Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1.5 7A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 6h8.17l1.313-6zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
            </svg>
            {cartCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-warning text-dark"
                style={{ fontSize: '0.65rem' }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;