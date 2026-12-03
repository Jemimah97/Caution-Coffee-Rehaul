import SectionHeader from '../components/SectionHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { servicesData } from '../data/servicesData.js';

function ServicesPage() {
  return (
    <section className="py-5 caution-panel-dark">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="Maintenance, Consulting, Wholesale & Events"
          subtitle="Practical support for cafes, offices, and events across Angeles City and Pampanga."
        />

        <div className="row g-4">
          {servicesData.map((service) => (
            <div className="col-md-6" key={service.id}>
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;