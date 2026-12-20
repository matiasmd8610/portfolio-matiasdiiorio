// import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-blue-500 text-white p-4">
        <nav>
          <ul className="flex flex-col xl:flex-col space-x-4">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
              <NavLink to="/#proyects" className={({ isActive }) => isActive ? "active" : ""}>Proyectos</NavLink>
              <NavLink to="/#about" className={({ isActive }) => isActive ? "active" : ""}>Sobre mi</NavLink>
            </li>
          </ul>
        </nav>
    </header>
  )
}

export default Header