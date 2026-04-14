import NavBar from './NavBar'
import banaLogo from "../../images/logo/banaLeaf.png"
import "./Nav.scss"


const Header = () => {
  return (
    <div className="flex_box_row_center spaceBetween header_navbar">
          <div className='relative'>
          <img src={banaLogo} alt="logo" className="logoLeave"/>
          <p className='absolute header_text' >Pavizham</p>
          <p className='absolute header_text text_2' >Restarant</p>
          </div>
        <NavBar />
        </div>
  )
}

export default Header
