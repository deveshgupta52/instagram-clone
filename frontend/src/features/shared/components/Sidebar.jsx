import React from 'react'
import { Home, Search, Compass, PlaySquare, MessageCircle, Heart, PlusSquare, User, Menu, Disc, Settings } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import logo from '../../../assets/logo.png'
import SearchDrawer from '../../search/components/SearchDrawer'
import Notification from '../../notification/components/Notification'
import { useSelector } from 'react-redux'

const SidebarItem = ({ icon: Icon, label, href, active, isCollapsed }) => {
  return (
    <Link 
      to={href}
      className={`flex items-center gap-4 p-3 my-1 rounded-lg transition-all duration-300 hover:bg-neutral-800 group/item ${active ? 'font-bold' : ''}`}
    >
      <div className="min-w-[24px]">
        <Icon className={`w-6 h-6 transition-transform duration-300 group-hover/item:scale-110`} />
      </div>
      <span className={`text-base truncate transition-all duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-0 group-hover:opacity-100 group-hover:pointer-events-auto'} pointer-events-none`}>
        {label}
      </span>
    </Link>
  )
}

const Sidebar = () => {
  const location = useLocation()
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [isNotifOpen, setIsNotifOpen] = React.useState(false)
  const loggedInUser = useSelector((state) => state.auth.user)

  const isCollapsed = isSearchOpen || isNotifOpen

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    setIsNotifOpen(false)
  }

  const toggleNotif = () => {
    setIsNotifOpen(!isNotifOpen)
    setIsSearchOpen(false)
  }
  
  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Search', onClick: toggleSearch },
    { icon: Compass, label: 'Explore', href: '/explore' },
    { icon: MessageCircle, label: 'Messages', href: '/messages' },
    { icon: Heart, label: 'Notifications', onClick: toggleNotif },
    { icon: PlusSquare, label: 'Create', href: '/create-post' },
    { icon: User, label: 'Profile', href: `/profile/${loggedInUser?.username}` },
  ]

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-black border-r border-neutral-800 transition-all duration-300 ease-in-out group ${isCollapsed ? 'w-[72px]' : 'w-[72px] hover:w-[240px]'} z-50 flex flex-col p-3 overflow-hidden text-white`}>
      {/* Logo Section */}
      <div className="mb-8 pt-4 px-2 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="min-w-[32px] w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
             <img src={logo} alt="Radius" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl font-bold tracking-tight transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
            Radius
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        {navItems.map((item) => (
          item.onClick ? (
            <button 
              key={item.label}
              onClick={item.onClick}
              className={`flex items-center gap-4 p-3 my-1 rounded-lg transition-all duration-300 hover:bg-neutral-800 group/item w-full text-left`}
            >
              <div className="min-w-[24px]">
                <item.icon className={`w-6 h-6 transition-transform duration-300 group-hover/item:scale-110`} />
              </div>
              <span className={`text-base truncate transition-all duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-0 group-hover:opacity-100 group-hover:pointer-events-auto'} pointer-events-none`}>
                {item.label}
              </span>
            </button>
          ) : (
            <SidebarItem 
              key={item.label} 
              {...item} 
              active={location.pathname === item.href}
              isCollapsed={isCollapsed}
            />
          )
        ))}
      </nav>

      {/* Settings at bottom */}
      <div className="border-t border-neutral-800 pt-2">
        <SidebarItem
          icon={Settings}
          label="Settings"
          href="/settings"
          active={location.pathname === '/settings'}
          isCollapsed={isCollapsed}
        />
      </div>

      {/* Drawers */}
      <SearchDrawer isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Notification isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />

    
    </aside>
  )
}

export default Sidebar

