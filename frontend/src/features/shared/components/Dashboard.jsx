import React from 'react'
import NearestConnection from '../../nearest-user/components/NearestConnection'
import NearestSuggestedUser from '../../nearest-user/components/NearestSuggestedUser'
import Feed from '../../post/pages/Feed'

const Dashboard = () => {
  return (
    <div className='flex flex-col lg:flex-row gap-8 h-full overflow-hidden px-4 md:px-8'>
      {/* Left Div - Fixed Connection + Scrollable Feed */}
      <div className='flex-1 h-full flex flex-col overflow-hidden'>
        {/* Connection Bar - Fixed at top of this area */}
        <div className="sticky top-0 z-10 bg-neutral-950">
          <div className="flex-shrink-0">
            <NearestConnection />
          </div>
        </div>
        
        {/* Feed - Scrollable */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-20 md:pb-8">
          <Feed /> 
        </div>
      </div>

      {/* Right Div - Fixed Suggested Users (Hidden on Mobile/Tablet) */}
      <div className='hidden lg:block w-[300px] shrink-0 pt-14 h-full overflow-y-auto no-scrollbar pb-8'>
        <NearestSuggestedUser />
      </div>
    </div>
  )
}

export default Dashboard
