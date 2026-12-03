function Hero({ eyebrow, title, lead, imageSrc, imageAlt, primaryHref, primaryLabel }) {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            {eyebrow && (
              <p className="text-uppercase small fw-bold text-secondary mb-2">
                {eyebrow}
              </p>
            )}
            <h1 className="display-4 fw-bold mb-3">{title}</h1>
            <p className="lead text-secondary mb-4">{lead}</p>
            <a className="btn btn-dark btn-lg" href={primaryHref}>
              {primaryLabel}
            </a>
          </div>
          <div className="col-12 col-lg-6">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="img-fluid rounded shadow-sm w-100"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
