import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import logo from '../images/Group 1116606595.png'

const Layout = () => {
  return (
    <>
     <nav>
        <img src={logo} alt="" />
        <div>
        <Link to={"/"}>Home</Link>
        <Link to={"/"}>Contact</Link>
        <Link to={"/"}>About</Link>
        <Link to={"/error"}>Error</Link>
        <Link to={"/login"}>Login</Link>
        <Link to={"/register"}>Sign in</Link>
        </div>

        <div>
            <input className='p-2 bg-gray-200 rounded-[5px]' type="search" />
        </div>
     </nav> 
     <div>
        <Outlet/>
     </div>
     <footer>

     </footer>
    </>
  )
}

export default Layout
