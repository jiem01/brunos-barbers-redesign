import { useHashRoute } from './hooks/useHashRoute.js'
import ScrollToTop from './components/ScrollToTop.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import VisitPage from './pages/VisitPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const routes = {
  '/': HomePage,
  '/services': ServicesPage,
  '/team': TeamPage,
  '/visit': VisitPage,
}

function App() {
  const route = useHashRoute()
  const Page = routes[route] ?? NotFoundPage

  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop route={route} />
      <Navbar currentRoute={route} />
      <main className="flex-grow-1">
        <Page />
      </main>
      <Footer />
    </div>
  )
}

export default App
