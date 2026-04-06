import React from 'react'
import { Link } from 'react-router-dom'
import "../../App.scss"

const NavBar = () => {
  return (
    <nav className='flex_box_row_center'>
      <Link className='link' to="home" >HOME</Link>
      <Link className='link' to="menu" >MENU</Link>
      <Link className='link' to="catering" >CATERING</Link>
    </nav>
  )
}

export default NavBar
