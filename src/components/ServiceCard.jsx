import { Link } from 'react-router-dom';

function ServiceCard({ service }) {
  return (
    <div className="card h-100 bg-dark text-white border border-secondary shadow-sm">
      <div className="card-body d-flex flex-column p-4">
        <span className="badge text-bg-warning text-dark align-self-start mb-3">
          {service.category}
        </span>
        <h5 className="card-title fw-bold mb-2">{service.title}</h5>
        <p className="card-text small text-white-50">{service.summary}</p>

        <ul className="list-unstyled small text-light opacity-75 d-grid gap-1 my-3 flex-grow-1">
          {service.inclusions.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>

        <Link to="/contact" className="btn btn-sm btn-caution w-100 text-decoration-none">
          {service.ctaLabel}
        </Link>
      </div>
    </div>
  );
}

export default ServiceCard;