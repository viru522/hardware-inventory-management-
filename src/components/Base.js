import React from 'react'
import Navbar from './Navbar'

const Base = ({title="welcome",children}) => {
  return (
    <>
    <Navbar/>
      {children}
    </>
  )
}

export default Base
