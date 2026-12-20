// import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className="py-4">
        <div className='container flex flex-col xl:flex-row items-center justify-between'>
          <div className="logo font-extrabold text-3xl leading-0 tracking-tight"><span className="text-blue-main">&#123;</span>Matias Di Iorio <span className="text-blue-main">Dev</span><span className="text-blue-main">&#125;</span></div>
          <nav>
            <ul className="flex flex-col xl:flex-col space-x-4">
              <li>
                <NavLink to="/hero" className={({ isActive }) => isActive ? "active" : ""}>Inicio</NavLink>
                <NavLink to="/#proyects" className={({ isActive }) => isActive ? "active" : ""}>Proyectos</NavLink>
                <NavLink to="/#experience" className={({ isActive }) => isActive ? "active" : ""}>Experiencia</NavLink>
                <NavLink to="/#about" className={({ isActive }) => isActive ? "active" : ""}>Sobre mi</NavLink>
                <NavLink to="/#skills" className={({ isActive }) => isActive ? "active" : ""}>Skills</NavLink>
                <NavLink to="/#certificates" className={({ isActive }) => isActive ? "active" : ""}>Certificaciones</NavLink>
                <NavLink to="/#contact" className={({ isActive }) => isActive ? "active" : ""}>Contacto</NavLink>
              </li>
            </ul>
          </nav>
        </div>
    </header>
  )
}

export default Header