import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { StatsStrip } from './sections/StatsStrip'
import { Services } from './sections/Services'
import { CharterSteps } from './sections/CharterSteps'
import { Fleet } from './sections/Fleet'
import { Clients } from './sections/Clients'
import { navItems } from './data/content'

const pendingSections = navItems.filter((item) => !['beranda', 'layanan', 'armada'].includes(item.id))

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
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
        <Clients />
        {pendingSections.map((item) => (
          <section key={item.id} id={item.id} className="py-24">
            <div className="shell">
              <h2 className="text-3xl font-semibold tracking-[-0.03em]">{item.label}</h2>
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  )
}
