import { siteMeta } from '../data/siteMeta.js'

function Footer() {
  return (
    <footer className="bg-dark text-white-50 py-4 mt-5" data-bs-theme="dark">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <p className="text-white fw-bold mb-1">{siteMeta.brandName}</p>
            <p className="small mb-0">{siteMeta.projectNote}</p>
          </div>
          <div className="col-12 col-lg-6">
            <p className="text-white fw-bold mb-1">About this project</p>
            <p className="small mb-0">
              A frontend-only school requirement. Team profiles and some prices
              are demo data, clearly labelled on the pages where they appear.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
