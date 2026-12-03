import { AnimatePresence } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { GridLines, SideSocials } from './components/Chrome'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { PreloaderProvider } from './components/Preloader'
import { SmoothScroll } from './lib/SmoothScroll'
import About from './pages/About'
import Approach from './pages/Approach'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Work from './pages/Work'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/approach" element={<Approach />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <PreloaderProvider>
          <div className="grain" aria-hidden />
          <GridLines />
          <SideSocials />
          <Nav />
          <Cursor />
          <AnimatedRoutes />
        </PreloaderProvider>
      </SmoothScroll>
    </BrowserRouter>
  )
}
