import React from 'react'
import FeaturedBlogCard from '../components/FeaturedBlogCard'
import { featuredBlogsData } from '../data/FeaturedBlogData'
import HeadingWithButton from '../components/HeadingWithButton'

const FeaturedBlogs = () => {
  return (
    <div className='w-full min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-12 sm:py-15'>

      <HeadingWithButton>
        Featured Blogs
      </HeadingWithButton>

      <div className='flex flex-wrap justify-center lg:justify-between gap-8 sm:gap-y-10'>

        {featuredBlogsData.map((value) => (
          <FeaturedBlogCard
            key={value.id}
            value={value}
          />
        ))}

      </div>

    </div>
  )
}

export default FeaturedBlogs