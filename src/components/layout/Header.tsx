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
import { useState, useEffect, useLayoutEffect } from 'react'

const STICKY_OFFSET = 60;
const SCROLL_KEY = 'scroll-y';

// Scroll position to go back to after a refresh (0 when there is none). The browser
// only restores it after the first render, and sometimes not at all, because the page
// is still empty when it loads.
const getRestoredScroll = (): number => {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  const isRestored = navigation?.type === 'reload' || navigation?.type === 'back_forward';
  const savedScroll = Number(sessionStorage.getItem(SCROLL_KEY));
  return isRestored && savedScroll >= STICKY_OFFSET ? savedScroll : 0;
}

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeMenu, setActiveMenu] = useState<boolean>(false);
  const [restoredScroll] = useState<number>(getRestoredScroll);
  const [sticky, setSticky] = useState<string>(restoredScroll ? 'is-sticky no-animation' : '');

  const toggleMenu = () => {
    setActiveMenu(!activeMenu);
  }

  const isSticky = () => {
    const isScrolled = window.scrollY >= STICKY_OFFSET;
    // Keep the current class while scrolled, so "no-animation" lasts until the user returns to the top.
    setSticky((current) => (isScrolled ? current || 'is-sticky' : ''));
  };

  useLayoutEffect(() => {
    if (restoredScroll) window.scrollTo({ top: restoredScroll, behavior: 'instant' });
  }, [restoredScroll]);

  useEffect(() => {
    const saveScroll = () => sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));

    window.addEventListener("scroll", isSticky);
    window.addEventListener("pagehide", saveScroll);

    return () => {
        window.removeEventListener("scroll", isSticky);
        window.removeEventListener("pagehide", saveScroll);
    };
  }, []);

  return (
    <header className={`py-4 fixed w-full left-0 top-0 z-999 ${sticky}`}>
        <div className='container flex flex-row items-center justify-between'>
          <a href="#hero">
            <div className="logo font-extrabold text-3xl leading-0 tracking-tight">
              <span className="text-text-accent">&#123;</span>MD.<span className="text-text-accent">Dev</span><span className="text-text-accent">&#125;</span>
            </div>
          </a>
          <nav className={`menu ${activeMenu ? 'active' : ''}`}>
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
          <div className="flex flex-row gap-3 items-center">
            <button type="button" className="p-2 cursor-pointer leading-none bg-white hover:bg-blue-600 transition-colors border border-gray-400 aspect-square flex items-center justify-center rounded-full"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            >
              {theme === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </button>
            <a href="#" className="p-2 cursor-pointer leading-none bg-white hover:bg-blue-600 transition-colors border border-gray-400 aspect-square flex items-center justify-center rounded-full" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M15.5 9a5 5 0 0 1 5 5v6.5h-3.75V14a1.25 1.25 0 0 0-2.5 0v6.5H10.5V14a5 5 0 0 1 5-5Z"></path><path d="M3.5 9.75h3.75V20.5H3.5Z"></path>
                <circle cx="5.4" cy="5.4" r="1.9"></circle>
              </svg>
            </a>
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