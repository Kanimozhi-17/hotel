import React from 'react'
import NavBar from './NavBar'
import banaLogo from "../../images/logo/banaLeaf.png"
import "./Nav.scss"


const Header = () => {
  return (
    <div className="flex_box_row_center spaceBetween">
          <div className='relative'>
          <img src={banaLogo} alt="logo" className="logoLeave"/>
          {/* <p className='absolute' >Pavizham</p>
          <p className='absolute' >Restarant</p> */}
          </div>
        <NavBar />
        </div>
  )
}

export default Header
