// import React from 'react'
import { NavLink } from 'react-router-dom'
// import HomeIcon from '@mui/icons-material/Home'
import FolderIcon from '@mui/icons-material/Folder'
import PsychologyIcon from '@mui/icons-material/Psychology';
import PersonIcon from '@mui/icons-material/Person'
import CodeIcon from '@mui/icons-material/Code'
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'
import EmailIcon from '@mui/icons-material/Email'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useTheme } from '../context/useTheme'

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="py-4 fixed w-full left-0 top-0 z-50">
        <div className='container flex flex-col xl:flex-row items-center justify-between'>
          <div className="logo font-extrabold text-3xl leading-0 tracking-tight"><span className="text-blue-main">&#123;</span>MD.<span className="text-blue-main">Dev</span><span className="text-blue-main">&#125;</span></div>
          <nav>
            <ul className="flex flex-col xl:flex-row gap-7 items-center">
              {/* <li>
                <NavLink to="/hero" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><HomeIcon fontSize="small" className="mr-1.5 text-blue-main" />Inicio</NavLink>
                </li> */}
              <li>
                <NavLink to="/#about" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><PersonIcon fontSize="small" className="mr-1.5 text-blue-main" />Sobre mi</NavLink>
              </li>
              <li>
                <NavLink to="/#proyects" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><FolderIcon fontSize="small" className="mr-1.5 text-blue-main" />Proyectos</NavLink>
              </li>
              <li>
                <NavLink to="/#experience" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><PsychologyIcon fontSize="small" className="mr-1.5 text-blue-main" />Experiencia</NavLink>
              </li>
              <li>
                <NavLink to="/#skills" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><CodeIcon fontSize="small" className="mr-1.5 text-blue-main" />Skills</NavLink>
              </li>
              <li>
                <NavLink to="/#certificates" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><WorkspacePremiumIcon fontSize="small" className="mr-1.5 text-blue-main" />Certificaciones</NavLink>
              </li>
              <li>
                <NavLink to="/#contact" className={({ isActive }) => `inline-flex items-center ${isActive ? "active" : ""}`}><EmailIcon fontSize="small" className="mr-1.5 text-blue-main" />Contacto</NavLink>
              </li>
            </ul>
          </nav>
          <div className="flex flex-row gap-4 items-center">
            <button type="button" className="p-1 cursor-pointer leading-none hover:bg-blue-600 transition-colors border border-blue-main aspect-square flex items-center justify-center rounded-full"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            >
              {theme === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </button>
          </div>
        </div>
    </header>
  )
}

export default Header