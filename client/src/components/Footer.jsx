import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='px-6 md:px-16 lg:px-36 mt-36 w-full text-gray-300'>
      <div className='flex flex-col md:flex-row justify-between w-full gap-10 border-t border-white/10 pt-14 border-b pb-14'>
        <div className='md:max-w-96'>
          <img className='w-36 h-auto' src={assets.logo} alt='Showtime' />
          <p className='mt-5 text-sm text-gray-400 leading-relaxed'>
            Book cinema tickets in seconds. Browse now-playing releases, pick your exact seats in real time, and enjoy seamless checkout for every showtime.
          </p>
          <div className='flex items-center gap-3 mt-5'>
            <img src={assets.googlePlay} alt='Get it on Google Play' className='h-9 w-auto opacity-90 hover:opacity-100 transition-opacity' />
            <img src={assets.appStore} alt='Download on the App Store' className='h-9 w-auto opacity-90 hover:opacity-100 transition-opacity' />
          </div>
        </div>

        <div className='flex-1 flex items-start md:justify-end gap-16 md:gap-32'>
          <div>
            <h2 className='font-semibold text-white mb-4'>Explore</h2>
            <ul className='text-sm text-gray-400 space-y-2.5'>
              <li>
                <Link to='/' onClick={() => window.scrollTo(0, 0)} className='hover:text-white transition-colors'>
                  Home
                </Link>
              </li>
              <li>
                <Link to='/movies' onClick={() => window.scrollTo(0, 0)} className='hover:text-white transition-colors'>
                  Now Showing
                </Link>
              </li>
              <li>
                <Link to='/my-bookings' onClick={() => window.scrollTo(0, 0)} className='hover:text-white transition-colors'>
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to='/favorite' onClick={() => window.scrollTo(0, 0)} className='hover:text-white transition-colors'>
                  Favorites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className='font-semibold text-white mb-4'>Get in touch</h2>
            <div className='text-sm text-gray-400 space-y-2.5'>
              <p>+254 703 966 756</p>
              <p>BradJohn70@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      <p className='py-6 text-center text-xs text-gray-500'>
        Copyright © {new Date().getFullYear()} Showtime. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
