import React from 'react'
import { instagramData } from '../data/FollowUsData'
import InstagramCard from '../components/InstagramCard'
import Heading from '../components/Heading'

const FollowUs = () => {
  return (
    <div className="w-full overflow-hidden py-16 sm:py-24 lg:py-30">

      {/* HEADING */}
      <Heading className="text-center px-5">
        Follow us on @wordcraft
      </Heading>

      {/* IMAGE ROW */}
      <div className="mt-8 sm:mt-10 flex items-center gap-4 sm:gap-6 overflow-x-auto px-5 sm:px-8 scrollbar-hide">

        {instagramData.map((item) => (
          <InstagramCard
            key={item.id}
            item={item}
          />
        ))}

      </div>

    </div>
  )
}

export default FollowUs