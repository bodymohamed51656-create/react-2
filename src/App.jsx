import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Product from './components/Product'

export default function App() {
  
const productsList = Array(8).fill(0);
  return (
    <>
    <h1 className="m-3 font-bold text-3xl">our product</h1>
    <div className="container grid grid-cols-4 ">

        
         {productsList.map(( index) => (
          <div key={index} className="">
             <Product />
          </div>
        ))}
         </div>
    
    </>
  )
}


