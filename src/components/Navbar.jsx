import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
    <nav>
      <div className="nav-items container">
        <div className="logo">
          <h1>My Anime <span className='wiki'>Wiki</span></h1>
        </div>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/anime">Anime</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
      </div>
    </nav>

    </>
  )
}

export default Navbar;