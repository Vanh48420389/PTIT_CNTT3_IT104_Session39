import React from 'react'
import './App.css'
import UploadImage from './components/UploadImage'
import ProductManager from './components/ProductManager'
import UploadMultipleImage from './components/UploadMultipleImage'
export default function App() {
  return (
    <div>
      <UploadImage></UploadImage>
      <hr />
      <UploadMultipleImage/>
      <hr />
      <ProductManager/>
      
    </div>
  )
}