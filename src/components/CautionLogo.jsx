import { Link } from 'react-router-dom';

function CautionLogo({ to = '/', showText = true, size = 34 }) {
  return (
    <Link
      to={to}
      className="text-decoration-none d-inline-flex align-items-center gap-2"
      aria-label="Caution Coffee and Supply Home"
    >
      <span
        className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: '#f5b700',
          color: '#111111',
          clipPath: 'polygon(50% 6%, 96% 90%, 4% 90%)',
          fontWeight: 800,
          fontSize: `${Math.max(12, Math.round(size * 0.42))}px`,
          lineHeight: 1,
          paddingTop: `${Math.round(size * 0.14)}px`,
        }}
        aria-hidden="true"
      >
        !
      </span>

      {showText && (
        <span
          className="fw-bold text-uppercase"
          style={{
            color: '#f7f4ec',
            fontSize: '0.92rem',
            letterSpacing: '0.1em',
          }}
        >
          Caution Coffee &amp; Supply
        </span>
      )}
    </Link>
  );
}

export default CautionLogo;