function BranchCard({ branch }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column p-4">
        <h3 className="h5 fw-bold mb-1">{branch.name}</h3>
        <p className="text-secondary fw-semibold mb-3">{branch.city}</p>
        <address className="flex-grow-1 mb-4 fst-normal">
          {branch.address}
          <br />
          <span className="text-secondary small">{branch.phone}</span>
        </address>
        <div className="border-top pt-3">
          <p className="text-secondary small mb-1">Hours: {branch.hours}</p>
          <p className="text-secondary small mb-0 fst-italic">
            Demo hours — confirm with the branch
          </p>
        </div>
      </div>
    </div>
  )
}

export default BranchCard
