import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import BranchCard from '../components/BranchCard.jsx'
import { branches } from '../data/branches.js'
import visitImage from '../assets/images/visit-interior.jpg'

function VisitPage() {
  return (
    <>
      <Hero
        eyebrow="Visit us"
        title="We're right around the corner"
        lead="Wherever you are, Bruno's Barbers will always be there for you. Check out our list of stores."
        imageSrc={visitImage}
        imageAlt="Barbershop chair and reception area in warm interior light"
        primaryHref="#/services"
        primaryLabel="View Our Services"
      />

      <section className="py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Our branches"
            title="Find a branch"
            lead="Branch names, addresses, and phone numbers are from the official site. The opening hours shown are demo values."
          />
          <div className="row g-4">
            {branches.map((branch) => (
              <div className="col-12 col-md-6 col-lg-4" key={branch.id}>
                <BranchCard branch={branch} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default VisitPage
