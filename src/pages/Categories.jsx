import React from 'react'
import LandingPage from "../components/LandingPage"
import CategoriesLayout from '../components/CategoriesLayout'
import FilteredCategory from '../sections/FilteredCategory'

const Categories = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="All Categories"
      />

      <CategoriesLayout />

      <FilteredCategory />

    </div>
  )
}

export default Categories