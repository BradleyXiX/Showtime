import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Loading = () => {
  const { nextUrl } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (!nextUrl) return
    const timer = setTimeout(() => {
      navigate('/' + nextUrl)
    }, 8000)
    return () => clearTimeout(timer)
  }, [nextUrl, navigate])

  return (
    <div
      className='flex flex-col items-center justify-center gap-3 h-[80vh]'
      role='status'
      aria-live='polite'
      aria-label='Loading content'
    >
      <div className='animate-spin rounded-full h-12 w-12 border-2 border-white/15 border-t-primary' />
      <span className='sr-only'>Loading…</span>
    </div>
  )
}

export default Loading
