import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function NoiseTexture() {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
      aria-hidden="true"
    >
      <filter id="noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  )
}

export default function Layout() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <NoiseTexture />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
