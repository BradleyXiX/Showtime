import React, { useRef, useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const DateSelect = ({ dateTime, id }) => {
  const navigate = useNavigate()
  const scrollRef = useRef(null)
  const [selected, setSelected] = useState(null)

  const dates = Object.keys(dateTime || {})

  const scrollDates = (direction) => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: direction * 220, behavior: 'smooth' })
  }

  const onBookHandler = () => {
    if (!selected) {
      return toast('Please select a date')
    }
    navigate(`/movies/${id}/${selected}`)
    window.scrollTo(0, 0)
  }

  return (
    <section id='dateSelect' className='pt-24 scroll-mt-24'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-8 relative p-6 sm:p-8 bg-surface border border-white/10 rounded-2xl shadow-xl shadow-black/30 overflow-hidden'>
        <BlurCircle top='-100px' left='-100px' />
        <BlurCircle top='100px' right='0px' />

        <div className='w-full md:w-auto relative z-10'>
          <h2 className='text-lg font-semibold text-white'>Choose Date</h2>
          <div className='flex items-center gap-3 text-sm mt-5'>
            <button
              type='button'
              aria-label='Scroll dates left'
              onClick={() => scrollDates(-1)}
              className='p-2 rounded-full border border-white/10 bg-surface-elevated text-gray-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0'
            >
              <ChevronLeftIcon className='w-5 h-5' />
            </button>

            <div
              ref={scrollRef}
              className='flex items-center gap-3 overflow-x-auto no-scrollbar max-w-full md:max-w-lg py-1'
            >
              {dates.map((date) => {
                const parsed = new Date(date)
                const isSelected = selected === date
                return (
                  <button
                    type='button'
                    key={date}
                    aria-pressed={isSelected}
                    onClick={() => setSelected(date)}
                    className={`flex flex-col items-center justify-center min-w-16 h-18 px-2 rounded-xl cursor-pointer transition-all duration-200 shrink-0 ${
                      isSelected
                        ? 'bg-primary text-white shadow-md shadow-primary/30 border border-primary'
                        : 'bg-surface-elevated text-gray-300 border border-white/10 hover:border-primary/60 hover:text-white'
                    }`}
                  >
                    <span className='text-[11px] uppercase tracking-wider opacity-75'>
                      {parsed.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className='text-base font-semibold leading-tight tabular-nums'>
                      {parsed.getDate()}
                    </span>
                    <span className='text-[11px] opacity-80'>
                      {parsed.toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type='button'
              aria-label='Scroll dates right'
              onClick={() => scrollDates(1)}
              className='p-2 rounded-full border border-white/10 bg-surface-elevated text-gray-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0'
            >
              <ChevronRightIcon className='w-5 h-5' />
            </button>
          </div>
        </div>

        <button
          type='button'
          onClick={onBookHandler}
          className='relative z-10 w-full md:w-auto bg-primary hover:bg-primary-dull text-white px-9 py-3 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer active:scale-95 shadow-lg shadow-primary/25 shrink-0'
        >
          Book Now
        </button>
      </div>
    </section>
  )
}

export default DateSelect
