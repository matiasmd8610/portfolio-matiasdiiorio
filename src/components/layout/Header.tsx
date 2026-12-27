// import React from 'react'
// import HomeIcon from '@mui/icons-material/Home'
import FolderIcon from '@mui/icons-material/Folder'
import PsychologyIcon from '@mui/icons-material/Psychology';
import PersonIcon from '@mui/icons-material/Person'
import CodeIcon from '@mui/icons-material/Code'
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'
import EmailIcon from '@mui/icons-material/Email'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useTheme } from '../../context/useTheme'
import { useState, useEffect } from 'react'


const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeMenu, setActiveMenu] = useState<boolean>(false);
  const [sticky, setSticky] = useState<string>('');

  const toggleMenu = () => {
    setActiveMenu(!activeMenu);
  }

  const isSticky = () => {
    const stickyClass = window.scrollY >= 60 ? "sticky" : "";
    setSticky(stickyClass);
  };

  useEffect(() => {
    window.addEventListener("scroll", isSticky);

    return () => {
        window.removeEventListener("scroll", isSticky);
    };
  }, []);

  return (
    <header className={`py-4 fixed w-full left-0 top-0 z-50 ${sticky}`}>
        <div className='container flex flex-row items-center justify-between'>
          <a href="#hero">
            <div className="logo font-extrabold text-3xl leading-0 tracking-tight">
              <span className="text-text-accent">&#123;</span>MD.<span className="text-text-accent">Dev</span><span className="text-text-accent">&#125;</span>
            </div>
          </a>
          <nav className={`menu hidden xl:block ${activeMenu ? 'active' : ''}`}>
            <ul className="flex flex-col xl:flex-row gap-7 items-center">
              <li>
                <a href="#about" className="inline-flex items-center"><PersonIcon fontSize="small" className="mr-1.5 text-text-accent" />Sobre mi</a>
              </li>
              <li>
                <a href="#proyects" className="inline-flex items-center"><FolderIcon fontSize="small" className="mr-1.5 text-text-accent" />Proyectos</a>
              </li>
              <li>
                <a href="#experience" className="inline-flex items-center"><PsychologyIcon fontSize="small" className="mr-1.5 text-text-accent" />Experiencia</a>
              </li>
              <li>
                <a href="#skills" className="inline-flex items-center"><CodeIcon fontSize="small" className="mr-1.5 text-text-accent" />Skills</a>
              </li>
              <li>
                <a href="#certificates" className="inline-flex items-center"><WorkspacePremiumIcon fontSize="small" className="mr-1.5 text-text-accent" />Certificaciones</a>
              </li>
              <li>
                <a href="#contact" className="inline-flex items-center"><EmailIcon fontSize="small" className="mr-1.5 text-text-accent" />Contacto</a>
              </li>
            </ul>
          </nav>
          <div className="flex flex-row gap-4 items-center">
            <button type="button" className="p-2 cursor-pointer leading-none hover:bg-blue-600 transition-colors border border-blue-main aspect-square flex items-center justify-center rounded-full"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            >
              {theme === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </button>
            <button type="button" className="hamburger-menu lg:hidden p-2 cursor-pointer leading-none hover:bg-blue-600 transition-colors border border-blue-main aspect-square flex flex-col items-center justify-center rounded-full"
            onClick={toggleMenu}
            >
              <span className="h-0.5 w-5 bg-black block mb-1"></span>
              <span className="h-0.5 w-5 bg-black block"></span>
            </button>
          </div>
        </div>
    </header>
  )
}

export default Header