import React from 'react'
import {BrowserRouter, Route, Routes}from'react-router-dom'
import Addproduct from './Addproduct'
import Viewproduct from './Viewproduct'
import Card from './Card'

const Routing = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Addproduct></Addproduct>}></Route>
        <Route path='/viewpdct' element={<Viewproduct></Viewproduct>}></Route>
        <Route path='/card' element={<Card></Card>}></Route>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default Routing