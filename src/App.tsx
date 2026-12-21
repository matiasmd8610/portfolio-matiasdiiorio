import { ThemeProvider } from './context/ThemeProvider'
import Header from './components/Header'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Header />
        <main className='min-h-screen'>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/about" element={<About />} /> */}
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
