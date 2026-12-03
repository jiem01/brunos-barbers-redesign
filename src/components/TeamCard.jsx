import { formatYears } from '../utils/format.js'

function TeamCard({ member }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column p-4">
        <h3 className="h5 fw-bold mb-1">{member.name}</h3>
        <p className="text-secondary fw-semibold mb-3">{member.role}</p>
        <p className="flex-grow-1 mb-4">{member.bio}</p>
        <div className="border-top pt-3">
          <p className="text-secondary small mb-1">
            {formatYears(member.yearsExperience)} of experience
          </p>
          <p className="text-secondary small mb-0 fst-italic">
            Demo profile — not an actual employee
          </p>
        </div>
      </div>
    </div>
  )
}

export default TeamCard
