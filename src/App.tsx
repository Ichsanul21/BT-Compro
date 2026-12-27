import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { StatsStrip } from './sections/StatsStrip'
import { Services } from './sections/Services'
import { CharterSteps } from './sections/CharterSteps'
import { Fleet } from './sections/Fleet'
import { FleetMarquee } from './sections/FleetMarquee'
import { RouteMap } from './sections/RouteMap'
import { Clients } from './sections/Clients'
import { About } from './sections/About'
import { Contact } from './sections/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <StatsStrip />
        <Services />
        <CharterSteps />
        <Fleet />
        <FleetMarquee />
        <RouteMap />
        <Clients />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
