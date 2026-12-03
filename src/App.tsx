import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { Account } from './pages/Account'
import { Contact } from './pages/Contact'
import { CourseDetail } from './pages/CourseDetail'
import { Courses } from './pages/Courses'
import { Home } from './pages/Home'
import { Method } from './pages/Method'
import { NotFound } from './pages/NotFound'
import { Placement } from './pages/Placement'
import { Pricing } from './pages/Pricing'
import { Styleguide } from './pages/Styleguide'
import { Teachers } from './pages/Teachers'
import { Trial } from './pages/Trial'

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
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] rounded-[10px] bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <main id="main" tabIndex={-1} className="focus:outline-none">
              <Routes>
                <Route index element={<Home />} />
                <Route path="courses" element={<Courses />} />
                <Route path="courses/:slug" element={<CourseDetail />} />
                <Route path="method" element={<Method />} />
                <Route path="teachers" element={<Teachers />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="placement" element={<Placement />} />
                <Route path="trial" element={<Trial />} />
                <Route path="account" element={<Account />} />
                <Route path="contact" element={<Contact />} />
                <Route path="styleguide" element={<Styleguide />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
