import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { Method } from './pages/Method'
import { NotFound } from './pages/NotFound'
import { Programme } from './pages/Programme'
import { Programmes } from './pages/Programmes'
import { Story } from './pages/Story'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <a href="#main" className="sr-only z-[100] rounded-[10px] bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Routes>
            <Route index element={<Home />} />
            <Route path="courses" element={<Programmes />} />
            <Route path="courses/:slug" element={<Programme />} />
            <Route path="method" element={<Method />} />
            <Route path="story" element={<Story />} />
            <Route path="faq" element={<Faq />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
