import { LayoutDashboardIcon, ListCollapseIcon, ListIcon, PlusSquareIcon } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

const AdminSidebar = () => {
  const user = {
    firstName: 'Admin',
    lastName: 'User',
    imageUrl: assets.profile,
  }

  const adminNavlinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboardIcon },
    { name: 'Add Shows', path: '/admin/add-shows', icon: PlusSquareIcon },
    { name: 'List Shows', path: '/admin/list-shows', icon: ListIcon },
    { name: 'List Bookings', path: '/admin/list-bookings', icon: ListCollapseIcon },
  ]

  return (
    <aside className='h-[calc(100vh-64px)] md:flex flex-col items-center pt-8 max-w-14 md:max-w-60 w-full bg-surface/40 border-r border-white/10 text-sm shrink-0'>
      <img
        className='h-9 md:h-14 w-9 md:w-14 rounded-full mx-auto ring-1 ring-white/15 object-cover'
        src={user.imageUrl}
        alt='Admin profile'
      />
      <p className='mt-2.5 text-sm font-medium text-white max-md:hidden'>
        {user.firstName} {user.lastName}
      </p>
      <nav aria-label='Admin navigation' className='w-full mt-6 space-y-1'>
        {adminNavlinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end
            className={({ isActive }) =>
              `relative flex items-center max-md:justify-center gap-3 w-full py-2.5 md:pl-8 transition-colors ${
                isActive
                  ? 'bg-primary/15 text-primary font-medium'
                  : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <link.icon className='w-5 h-5 shrink-0' aria-hidden='true' />
                <span className='max-md:hidden'>{link.name}</span>
                {isActive && (
                  <span className='w-1 h-8 rounded-l bg-primary right-0 absolute' />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default AdminSidebar
