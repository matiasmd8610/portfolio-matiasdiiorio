import { ThemeProvider } from './context/ThemeProvider'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <ThemeProvider>
      {/* <BrowserRouter> */}
        <Header />
        <main className='min-h-screen'>
          <Hero />
          <About />
          <Experience />
          {/* <About /> */}
        </main>
      {/* </BrowserRouter> */}
    </ThemeProvider>
  )
}

export default App
