import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section className='relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-[url("/doomsday.webp")] bg-cover bg-center min-h-screen overflow-hidden'>
      {/* Seamless cinematic scrims for contrast and bottom transition into canvas */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/45 to-transparent'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-black/25'
      />

      <div className='relative z-10 flex flex-col items-start gap-4 max-w-xl'>
        <img
          src={assets.marvelLogo}
          alt='Marvel Studios'
          className='max-h-11 lg:h-11 mt-20 drop-shadow'
        />

        <h1 className='text-5xl md:text-[70px] leading-[1.08] tracking-tight font-semibold'>
          Avengers <br /> Doomsday
        </h1>

        <div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base text-gray-300'>
          <span>Action | Adventure | Sci-Fi</span>
          <div className='flex items-center gap-1.5'>
            <CalendarIcon className='w-4 h-4 text-gray-400' />
            <span>2026</span>
          </div>
          <div className='flex items-center gap-1.5'>
            <ClockIcon className='w-4 h-4 text-gray-400' />
            <span>2h 8m</span>
          </div>
        </div>

        <p className='max-w-md text-gray-300 leading-relaxed'>
          The surviving heroes must band together to protect their world from a devastating threat.
        </p>

        <button
          type='button'
          onClick={() => navigate('/movies')}
          className='group mt-2 flex items-center gap-2 px-7 py-3 text-sm text-white bg-primary hover:bg-primary-dull transition-all duration-200 rounded-full font-medium cursor-pointer shadow-lg shadow-primary/25 active:scale-95'
        >
          Explore Movies
          <ArrowRight className='w-4 h-4 transition-transform duration-200 group-hover:translate-x-1' />
        </button>
      </div>
    </section>
  )
}

export default HeroSection
