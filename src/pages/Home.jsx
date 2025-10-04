import React from 'react'
import Base from '../components/Base'
import ProductList from './ProductList'

const Home = () => {
  return (
    <div>
      <Base>
      
   <div className="tab mt-5">
   <ProductList/>
   </div>
      </Base>
    </div>
  )
}

export default Home
