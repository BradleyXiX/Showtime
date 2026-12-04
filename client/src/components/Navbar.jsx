import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { useAppContext } from '../context/AppContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { user } = useUser()
  const { openSignIn } = useClerk()
  const navigate = useNavigate()
  const { favoriteMovies } = useAppContext()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-full text-sm transition-colors duration-200 ${
      isActive
        ? 'bg-white/15 text-white font-medium'
        : 'text-gray-300 hover:text-white hover:bg-white/5'
    }`

  const handleNavClick = () => {
    window.scrollTo(0, 0)
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-4 transition-colors duration-300 ${
        isScrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent'
      }`}
    >
      <Link to='/' onClick={handleNavClick} className='max-md:flex-1'>
        <img src={assets.logo} alt='Showtime' className='w-36 h-auto' />
      </Link>

      <nav
        aria-label='Primary'
        className={`max-md:fixed max-md:inset-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-6 md:gap-2 md:px-3 py-2 md:rounded-full backdrop-blur-md bg-black/90 md:bg-white/10 md:border md:border-white/15 transition-all duration-300 ${
          isOpen
            ? 'max-md:opacity-100 max-md:pointer-events-auto'
            : 'max-md:opacity-0 max-md:pointer-events-none'
        }`}
      >
        <button
          type='button'
          aria-label='Close navigation menu'
          onClick={() => setIsOpen(false)}
          className='md:hidden absolute top-6 right-6 p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition cursor-pointer'
        >
          <XIcon className='w-6 h-6' />
        </button>

        <NavLink end onClick={handleNavClick} to='/' className={navLinkClass}>
          Home
        </NavLink>
        <NavLink onClick={handleNavClick} to='/movies' className={navLinkClass}>
          Movies
        </NavLink>
        <a
          href='/#trailers'
          onClick={() => setIsOpen(false)}
          className='px-3.5 py-1.5 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors duration-200'
        >
          Trailers
        </a>
        {user && (
          <NavLink onClick={handleNavClick} to='/my-bookings' className={navLinkClass}>
            My Bookings
          </NavLink>
        )}
        {favoriteMovies.length > 0 && (
          <NavLink onClick={handleNavClick} to='/favorite' className={navLinkClass}>
            Favorites
          </NavLink>
        )}
      </nav>

      <div className='flex items-center gap-4 sm:gap-6'>
        <button
          type='button'
          aria-label='Search movies'
          onClick={() => {
            navigate('/movies')
            window.scrollTo(0, 0)
          }}
          className='max-md:hidden p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer'
        >
          <SearchIcon className='w-5 h-5' />
        </button>

        {!user ? (
          <button
            type='button'
            onClick={openSignIn}
            className='px-5 py-2 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull text-white text-sm transition-colors duration-200 rounded-full font-medium cursor-pointer active:scale-95'
          >
            Login
          </button>
        ) : (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label='My Bookings'
                labelIcon={<TicketPlus width={15} />}
                onClick={() => navigate('/my-bookings')}
              />
            </UserButton.MenuItems>
          </UserButton>
        )}
      </div>

      <button
        type='button'
        aria-label='Open navigation menu'
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className='max-md:ml-3 md:hidden p-1.5 rounded-lg text-gray-200 hover:text-white hover:bg-white/10 transition cursor-pointer'
      >
        <MenuIcon className='w-7 h-7' />
      </button>
    </header>
  )
}

export default Navbar
