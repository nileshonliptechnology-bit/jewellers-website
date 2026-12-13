import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Export from './pages/Export';
import Contact from './pages/Contact'
import GoldScheme from './pages/GoldScheme'
import colors from './utils/colors'
import JewelryPage from '../src/components/Collection/JewelryPage';
import PolkiJewelry from './components/Collection/polki-jewelry'
import DiamondJewelry from './components/Collection/diamond-jewelry'
import GoldJewelry from './components/Collection/gold-jewelry'
import SilverJewelry from './components/Collection/silver-jewelry'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <div style={{ backgroundColor: colors.lightBackground, color: colors.text, minHeight: '100vh' }}>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="export" element={<Export/>} />
            <Route path="contact" element={<Contact />} />
            <Route path="gold-scheme" element={<GoldScheme />} />
             <Route path="/collection/judaical-products" element={<JewelryPage/>} />
            <Route path= "/collection/polki-jewelry" element={<PolkiJewelry/>} />
            <Route path= "/collection/diamond-jewelry" element={<DiamondJewelry/>} />
            <Route path= "/collection/gold-jewelry" element={<GoldJewelry/>} />
            <Route path= "/collection/silver-jewelry" element={<SilverJewelry/>} />
            
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
