import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import TeamCard from '../components/TeamCard.jsx';
import { productsData } from '../data/productsData.js';
import { servicesData } from '../data/servicesData.js';
import { teamData } from '../data/teamData.js';

function HomePage() {
  const featuredProducts = productsData.slice(0, 3);
  const featuredServices = servicesData.slice(0, 3);

  return (
    <div>
      <section className="caution-hero-band py-5 border-bottom border-secondary">
        <div className="container py-4 py-lg-5 text-center">
          <div className="caution-accent-bar mx-auto mb-3" />
          <div
            className="text-uppercase fw-bold text-warning mb-2"
            style={{ letterSpacing: '0.16em' }}
          >
            CAFE &bull; ROASTERY &bull; EQUIPMENT &bull; SUPPLY
          </div>
          <h1 className="display-5 fw-bold text-white mb-3">
            Built for Serious Coffee &amp; Reliable Cafe Operations
          </h1>
          <p className="lead text-white-50 mx-auto mb-4" style={{ maxWidth: '720px' }}>
            All your cafe essentials in one place—single-origin roasted beans, commercial espresso
            equipment and leasing, daily bar supplies, maintenance, and mobile coffee bars in
            Angeles City, Pampanga.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/catalog" className="btn btn-caution px-4 py-2 text-decoration-none">
              Shop Coffee &amp; Gear
            </Link>
            <Link to="/contact" className="btn btn-caution-outline px-4 py-2 text-decoration-none">
              Book Service or Bar
            </Link>
          </div>
        </div>
      </section>

      <section className="caution-panel-dark py-5 border-top border-secondary">
        <div className="container py-lg-3">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="h-100 p-4 p-md-5 caution-panel-dark border border-secondary d-flex flex-column justify-content-between">
                <div>
                  <div className="caution-accent-bar mb-3" />
                  <h2 className="fw-bold text-white mb-3">Coffee origin matters</h2>
                  <p className="text-white-50 mb-4">
                    Beyond roast curves and flavor notes, every origin carries a story of harvest,
                    terroir, and craft that connects your daily cup or cafe menu to where the
                    coffee is grown.
                  </p>
                </div>
                <div>
                  <Link
                    to="/catalog"
                    className="btn btn-caution px-4 py-2 text-decoration-none"
                  >
                    Shop Coffee
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="h-100 p-4 p-md-5 caution-panel-charcoal border border-secondary d-flex flex-column justify-content-between">
                <div>
                  <div className="caution-accent-bar mb-3" />
                  <h2 className="fw-bold text-white mb-3">Pull the perfect shot</h2>
                  <p className="text-white-50 mb-4">
                    Consistency drives every well-pulled espresso shot. Pair dependable commercial
                    equipment with scheduled maintenance and calibration so your bar stays ready.
                  </p>
                </div>
                <div>
                  <Link
                    to="/catalog"
                    className="btn btn-caution-outline px-4 py-2 text-decoration-none"
                  >
                    Shop Machines
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 caution-panel-dark border-top border-secondary">
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <SectionHeader
              eyebrow="Featured Lineup"
              title="Roasts, Supplies & Equipment"
              subtitle="Explore signature single-origin lots, cafe consumables, and commercial stations."
            />
            <Link to="/catalog" className="btn btn-caution-outline btn-sm text-decoration-none">
              View Full Catalog
            </Link>
          </div>

          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div className="col-md-6 col-lg-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 caution-panel-charcoal border-top border-secondary">
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <SectionHeader
              eyebrow="What We Do"
              title="Cafe & Equipment Services"
              subtitle="Maintenance, consulting, wholesale supply, and mobile coffee bar setups."
            />
            <Link to="/services" className="btn btn-caution-outline btn-sm text-decoration-none">
              All Services
            </Link>
          </div>

          <div className="row g-4">
            {featuredServices.map((service) => (
              <div className="col-md-6 col-lg-4" key={service.id}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 caution-panel-dark border-top border-secondary">
        <div className="container py-2">
          <SectionHeader
            eyebrow="The Crew Behind The Bar"
            title="Who Runs Caution Coffee & Supply"
            subtitle="Roastery specialists, espresso technicians, and barista crews supporting your brew."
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
    </div>
  );
}

export default HomePage;