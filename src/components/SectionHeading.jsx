function SectionHeading({ eyebrow, title, lead }) {
  return (
    <div className="mb-4">
      {eyebrow && (
        <p className="text-uppercase small fw-bold text-secondary mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="h1 fw-bold mb-2">{title}</h2>
      {lead && <p className="lead text-secondary mb-0">{lead}</p>}
    </div>
  )
}

export default SectionHeading
