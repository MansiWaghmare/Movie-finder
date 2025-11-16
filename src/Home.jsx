import React, { useContext } from 'react'
import { AppContext, useGlobalContext } from './Context'
import Movies from './Movies'
import Search from './Search'


const Home = () => {
  return (
    <>
    <Search/>
    <Movies/>
    </>
  )
}

export default Home