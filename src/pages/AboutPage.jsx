import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import TeamCard from '../components/TeamCard.jsx';
import { teamData } from '../data/teamData.js';

function AboutPage() {
  return (
    <section className="py-5 caution-panel-dark">
      <div className="container">
        <SectionHeader
          eyebrow="About Us"
          title="Caution Coffee & Supply"
          subtitle="Cafe, roastery, equipment, and supply hub along Angeles-Magalang Rd, Pulung Cacutud, Angeles City, Pampanga."
        />

        <div className="row g-4 mb-5">
          <div className="col-lg-7">
            <div className="card bg-dark text-white border border-secondary h-100">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3">Who We Are &amp; What We Do</h4>
                <p className="text-white-50">
                  Caution Coffee and Supply combines a specialty roastery and cafe with commercial
                  coffee equipment sales/leasing, bar consumables, machine servicing, cafe
                  consulting, and mobile coffee bar setups.
                </p>
                <p className="text-white-50 mb-4">
                  Whether you are dialing in a home pour-over, equipping a new cafe, or scheduling
                  preventive espresso maintenance, our workflow centers on clarity, consistency, and
                  dependable support.
                </p>
                <Link to="/contact" className="btn btn-caution px-4 py-2 text-decoration-none">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card caution-panel-charcoal text-white border border-secondary h-100">
              <div className="card-body p-4">
                <h5 className="fw-bold text-warning mb-3">Location &amp; Operations</h5>
                <p className="small text-white-50 mb-2">
                  <strong className="text-white">Address:</strong> Angeles-Magalang Rd, Pulung
                  Cacutud, Angeles City, Pampanga
                </p>
                <p className="small text-white-50 mb-2">
                  <strong className="text-white">Hours:</strong> Open Daily &bull; 8:00 AM – 8:00 PM
                </p>
                <p className="small text-white-50 mb-0">
                  <strong className="text-white">Focus:</strong> Roasted Beans, Cafe Supplies,
                  Espresso Equipment, Servicing &amp; Mobile Bar
                </p>
              </div>
            </div>
          </div>
        </div>

        <SectionHeader
          eyebrow="Team"
          title="People Behind the Operations"
          subtitle="Dedicated teams handling roasting, technical servicing, and barista/event execution."
        />

        <div className="row g-4">
          {teamData.map((member) => (
            <div className="col-md-6 col-lg-4" key={member.id}>
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutPage;