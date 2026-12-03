import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { teamMembers } from '../data/team.js'
import teamImage from '../assets/images/about-barber-cutting.jpg'

function TeamPage() {
  return (
    <>
      <Hero
        eyebrow="The team"
        title="Behind the chair"
        lead="Every profile on this page is fictional demo data created for a school project. None of these people work at Bruno's Barbers."
        imageSrc={teamImage}
        imageAlt="Barber shaping a client's haircut with scissors and comb"
        primaryHref="#/visit"
        primaryLabel="Find a Branch"
      />

      <section className="py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Demo profiles"
            title="Our barbers"
            lead="Fictional profiles used to demonstrate the Team screen layout."
          />
          <div className="row g-4">
            {teamMembers.map((member) => (
              <div className="col-12 col-md-6 col-lg-3" key={member.id}>
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default TeamPage
