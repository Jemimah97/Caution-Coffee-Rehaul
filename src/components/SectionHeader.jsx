function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="caution-accent-bar mb-2" />
      {eyebrow && (
        <div className="text-uppercase small fw-bold text-warning mb-1" style={{ letterSpacing: '0.08em' }}>
          {eyebrow}
        </div>
      )}
      <h2 className="fw-bold text-white mb-2">{title}</h2>
      {subtitle && <p className="text-white-50 mb-0">{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;