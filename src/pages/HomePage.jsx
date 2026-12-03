import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ProductCard from '../components/ProductCard.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { services } from '../data/services.js'
import { products } from '../data/products.js'
import { teamMembers } from '../data/team.js'
import heroImage from '../assets/images/hero-barbershop.jpg'

const featuredServices = services.slice(0, 3)
const teamPreview = teamMembers.slice(0, 3)

function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Unofficial student redesign"
        title="Redefining the everyday standard"
        lead="Bruno's Barbers is a full-service barbershop, serving clients since 1988 with barbering, styling, and grooming done with care and precision."
        imageSrc={heroImage}
        imageAlt="Warmly lit barbershop interior with barber chairs and mirrors"
        primaryHref="#/services"
        primaryLabel="View Our Services"
      />

      <section className="py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Who we are"
            title="Built on trust since 1988"
            lead="From a single shop to a growing network, Bruno's is a place where craft is respected and every cut is delivered with care."
          />
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <p className="mb-0">
                Bruno's Barbers is a full-service barbershop that provides an
                environment where men can relax and come out feeling good about
                themselves. Our vision is to be the leading global Filipino
                brand in grooming.
              </p>
            </div>
            <div className="col-12 col-md-6">
              <p className="mb-0">
                For over 35 years, we have served grandfathers, fathers,
                brothers, and sons - each visit a testament to our dedication to
                craftsmanship and building lasting relationships. Prices and
                service offerings may vary depending on the branch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-body-tertiary">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Upgrade your style"
            lead="Look and feel better from head to toe with our range of services."
          />
          <div className="row g-4">
            {featuredServices.map((service) => (
              <div className="col-12 col-md-6 col-lg-4" key={service.id}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <a className="btn btn-outline-dark" href="#/services">
              See all services
            </a>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Our products"
            title="Elevate your everyday grooming"
            lead="A small selection of Bruno's products, also available in all stores. Names and prices are from the official site."
          />
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-12 col-md-6 col-lg-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-body-tertiary">
        <div className="container">
          <SectionHeading
            eyebrow="The team"
            title="Behind the chair"
            lead="The people who shape every cut. Fictional demo profiles created for this school project."
          />
          <div className="row g-4">
            {teamPreview.map((member) => (
              <div className="col-12 col-md-6 col-lg-4" key={member.id}>
                <TeamCard member={member} />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <a className="btn btn-outline-dark" href="#/team">
              Meet the full team
            </a>
          </div>
        </div>
      </section>

      <section className="py-5 bg-dark text-white" data-bs-theme="dark">
        <div className="container text-center">
          <h2 className="h1 fw-bold mb-3">Ready when you are</h2>
          <p className="lead text-white-50 mb-4">
            Find the branch nearest you and drop by.
          </p>
          <a className="btn btn-light btn-lg" href="#/visit">
            View Branches
          </a>
        </div>
      </section>
    </>
  )
}

export default HomePage
