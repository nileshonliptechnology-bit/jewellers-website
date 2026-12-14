import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import colors from './utils/colors'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Export = lazy(() => import('./pages/Export'))
const Contact = lazy(() => import('./pages/Contact'))
const GoldScheme = lazy(() => import('./pages/GoldScheme'))
const JewelryPage = lazy(() => import('./components/Collection/JewelryPage'))
const PolkiJewelry = lazy(() => import('./components/Collection/polki-jewelry'))
const DiamondJewelry = lazy(() => import('./components/Collection/diamond-jewelry'))
const GoldJewelry = lazy(() => import('./components/Collection/gold-jewelry'))
const SilverJewelry = lazy(() => import('./components/Collection/silver-jewelry'))

function App() {
  return (
    <div style={{ backgroundColor: colors.lightBackground, color: colors.text, minHeight: '100vh' }}>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[#5a4a3a]">Loading...</div>}>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="export" element={<Export />} />
              <Route path="contact" element={<Contact />} />
              <Route path="gold-scheme" element={<GoldScheme />} />
              <Route path="/collection/judaical-products" element={<JewelryPage />} />
              <Route path="/collection/polki-jewelry" element={<PolkiJewelry />} />
              <Route path="/collection/diamond-jewelry" element={<DiamondJewelry />} />
              <Route path="/collection/gold-jewelry" element={<GoldJewelry />} />
              <Route path="/collection/silver-jewelry" element={<SilverJewelry />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  )
}

export default App
