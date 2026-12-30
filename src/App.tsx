import type { CSSProperties } from 'react'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Approach from './components/Approach'
import OffDuty from './components/OffDuty'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ACCENT } from './data'

// A single value themes everything (buttons, numbers, orbit, aurora): --accent.
const themeStyle = { '--accent': ACCENT } as CSSProperties

export default function App() {
  return (
    <div className="site" style={themeStyle}>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Approach />
        <OffDuty />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
