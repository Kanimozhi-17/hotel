import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../modules/Home/Home'
import MenuItems from '../modules/MenuItems/MenuItems'
import Catering from '../modules/Catering/Catering'
import MenuRoutes from './MenuRoutes'

const NavRoutes = () => {
  return (
    <Routes>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} >
        </Route>   
        <Route path='/menu/*' element={<MenuRoutes />} />
        <Route path='catering' element={<Catering />} />
    </Routes>
  )
}

export default NavRoutes
