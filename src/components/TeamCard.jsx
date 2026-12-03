function TeamCard({ member }) {
  return (
    <div className="card h-100 bg-dark text-white border border-secondary shadow-sm">
      <div className="card-body p-4 d-flex flex-column">
        <div className="caution-accent-bar mb-3" />
        <h5 className="card-title fw-bold mb-1">{member.name}</h5>
        <div className="small text-warning fw-semibold mb-2">{member.role}</div>
        <div className="badge text-bg-secondary align-self-start mb-3">{member.specialty}</div>
        <p className="card-text small text-white-50 mb-0 flex-grow-1">{member.bio}</p>
      </div>
    </div>
  );
}

export default TeamCard;