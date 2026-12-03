import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/services.js'
import servicesImage from '../assets/images/services-tools.jpg'

function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow="Our services"
        title="Crafted for confidence"
        lead="Keep your classic cut, try a new style, or personalize your trim. Every cut is crafted to bring out your best."
        imageSrc={servicesImage}
        imageAlt="Barber tools and grooming accessories arranged on a counter"
        primaryHref="#/visit"
        primaryLabel="Find a Branch"
      />

      <section className="py-5">
        <div className="container">
          <SectionHeading
            eyebrow="What we offer"
            title="Our services"
            lead="A selection of services offered by the shop, with sample prices and durations."
          />
          <div className="row g-4">
            {services.map((service) => (
              <div className="col-12 col-md-6 col-lg-4" key={service.id}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
          <p className="text-secondary small mt-4 mb-0">
            Prices and service offerings may vary depending on the branch, as
            stated on the official site. Only the Haircut price is verified;
            other prices and durations are demo samples.
          </p>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
