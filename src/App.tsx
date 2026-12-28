import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FloatingCta } from './components/FloatingCta'
import { Hero } from './sections/Hero'
import { StatsStrip } from './sections/StatsStrip'
import { About } from './sections/About'
import { VisionMission } from './sections/VisionMission'
import { Fleet } from './sections/Fleet'
import { Services } from './sections/Services'
import { CharterSteps } from './sections/CharterSteps'
import { Context } from './sections/Context'
import { Clients } from './sections/Clients'
import { Contact } from './sections/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <StatsStrip />
        <About />
        <VisionMission />
        <Fleet />
        <Services />
        <CharterSteps />
        <Context />
        <Clients />
        <Contact />
      </main>

      <Footer />
      <FloatingCta />
    </div>
  )
}
