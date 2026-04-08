import React from 'react'
import Sidebar from './Sidebar'
import NearestConnection from '../../nearest-user/components/NearestConnection'
import NearestSuggestedUser from '../../nearest-user/components/NearestSuggestedUser'
import Feed from '../../post/pages/Feed'

const Dashboard = () => {
  return (
    <div className='flex min-h-screen bg-black overflow-x-hidden'>
      <Sidebar />
      <main className='flex-1 ml-[72px] p-8 text-white flex gap-8'>
        {/* Left Div - NearestConnection at top */}
        <div className='flex-1'>
          <NearestConnection />
          <Feed /> 
        </div>

        {/* Right Div - NearestSuggestedUser */}
        <div className='w-[280px] shrink-0 pt-6'>
          <NearestSuggestedUser />
        </div>
      </main>
    </div>
  )
}

export default Dashboard
