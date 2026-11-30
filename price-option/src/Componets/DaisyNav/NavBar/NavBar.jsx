import Link from "../../Link/Link"
import { CiMenuFries } from 'react-icons/ci'
import { IoClose } from 'react-icons/io5'
import { useState } from 'react'

const routes = [
  { id: 1, name: 'Home', path: '/' },
  { id: 2, name: 'About', path: '/about' },
  { id: 3, name: 'Services', path: '/services' },
  { id: 4, name: 'Portfolio', path: '/portfolio' },
  { id: 5, name: 'Contact', path: '/contact' },
]

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav
      aria-label="Main navigation"
      className="relative flex items-center justify-center border-b border-cyan-400/20 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 px-6 py-4 shadow-lg shadow-black/30"
    >
      <button
        type="button"
        className="absolute left-6 text-white md:hidden"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? (
          <IoClose size={24} aria-hidden="true" />
        ) : (
          <CiMenuFries size={24} aria-hidden="true" />
        )}
      </button>
      <ul
        className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 top-full z-50 w-full flex-col items-center justify-center gap-4 border-b border-cyan-400/20 bg-slate-950/95 px-6 py-4 backdrop-blur-md md:static md:flex md:w-auto md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none`}
      >
        {routes.map((route) => (
          <Link key={route.id} route={route} />
        ))}
      </ul>
    </nav>
  )
}

export default NavBar