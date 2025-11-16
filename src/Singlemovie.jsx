import React from 'react'
import { useParams } from 'react-router-dom'

const Singlemovie = () => {
  const {id} = useParams();
  
  return (
    <h2>Single movie page {id}</h2>
  )
}

export default Singlemovie