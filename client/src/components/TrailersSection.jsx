import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  return (
    <section id='trailers' className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
      <div className='max-w-4xl mx-auto'>
        <h2 className='text-white font-semibold text-xl tracking-tight'>Trailers</h2>

        <div className='relative mt-6'>
          <BlurCircle top='-100px' right='-100px' />
          <div className='relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-surface shadow-2xl shadow-black/50'>
            <ReactPlayer
              url={currentTrailer.videoUrl}
              controls
              width='100%'
              height='100%'
            />
          </div>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-6'>
          {dummyTrailers.map((trailer, idx) => {
            const isActive = currentTrailer.videoUrl === trailer.videoUrl
            return (
              <button
                type='button'
                key={trailer.videoUrl}
                aria-label={`Play trailer ${idx + 1}`}
                aria-pressed={isActive}
                onClick={() => setCurrentTrailer(trailer)}
                className={`group relative aspect-video w-full rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-canvas opacity-100'
                    : 'opacity-75 hover:opacity-100 hover:-translate-y-0.5 border border-white/10'
                }`}
              >
                <img
                  src={trailer.image}
                  alt={`Trailer ${idx + 1} thumbnail`}
                  loading='lazy'
                  className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 brightness-75'
                />
                <span className='absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors'>
                  <PlayCircleIcon
                    strokeWidth={1.6}
                    className={`w-9 h-9 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-primary' : 'text-white'
                    }`}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TrailersSection
