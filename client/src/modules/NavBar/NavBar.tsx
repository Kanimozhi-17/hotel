import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import "../../App.scss"
import { pickLastPath } from '../../components/Functions/commonFn'

const NavBar = () => {
  const location = useLocation()

  //State Variables
  const [activePath , setActivePath] = useState("")

  useEffect(() => {
    if(location?.pathname){
      const activePath = pickLastPath(location?.pathname)
      setActivePath(activePath || "home")

    }
  },[location?.pathname])

  return (
    <nav className='flex_box_row_center'>
      <Link className={activePath !== "home" ?'link' : 'active'} to="home" >HOME</Link>
      <Link className={activePath !== "menu" ?'link' : 'active'} to="menu" >MENU</Link>
      <Link className={activePath !== "catering" ?'link' : 'active'} to="catering" >CATERING</Link>
    </nav>
  )
}

export default NavBar
