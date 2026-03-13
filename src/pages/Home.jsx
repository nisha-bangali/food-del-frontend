import React, { useState } from 'react'
import Hero from '../components/Hero'
import MenuList from '../components/MenuList'
import MenuItems from '../components/MenuItems'
import AppDownload from '../components/AppDownload'

const Home = () => {

    const [category,setCategory] = useState('All')
  return (
    <div>
      <Hero />
      <MenuList category={category} setCategory={setCategory} />
      <MenuItems category={category}/>
      <AppDownload />
    </div>
  )
}

export default Home
