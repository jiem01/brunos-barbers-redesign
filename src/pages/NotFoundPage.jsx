function NotFoundPage() {
  return (
    <section className="py-5">
      <div className="container text-center py-5">
        <p className="text-uppercase small fw-bold text-secondary mb-2">
          Page not found
        </p>
        <h1 className="display-5 fw-bold mb-3">
          That page does not exist
        </h1>
        <p className="lead text-secondary mb-4">
          The link may be broken, or the page may have moved.
        </p>
        <a className="btn btn-dark btn-lg" href="#/">
          Back to Home
        </a>
      </div>
    </section>
  )
}

export default NotFoundPage
