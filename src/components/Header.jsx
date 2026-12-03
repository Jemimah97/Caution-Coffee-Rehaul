import { Link, useLocation } from 'react-router-dom';

function Header() {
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
        <Link to="/" className="text-decoration-none d-flex align-items-center gap-2">
          <span
            className="d-inline-flex align-items-center justify-content-center fw-bold text-dark"
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#f5b700',
              borderRadius: '4px',
            }}
          >
            !
          </span>
          <span className="fw-bold text-white text-uppercase" style={{ letterSpacing: '0.08em' }}>
            Caution Coffee &amp; Supply
          </span>
        </Link>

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
        </div>
      </div>
    </header>
  );
}

export default Header;