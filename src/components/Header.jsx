import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import colors from '../utils/colors'
import Logo from '../assets/41.webp'

function Header() {
  const [showCollection, setShowCollection] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setShowCollection(false)
  }, [window.location.pathname])

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkStyle = (isActive) => ({
    color: isActive ? colors.secondary : colors.text,
    fontWeight: isActive ? '600' : '500',
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '18px',
    transition: 'all 0.3s ease',
    position: 'relative',
  })

  const activeUnderline = (isActive) => 
    isActive ? `after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-${colors.secondary} after:transition-all after:duration-300` : ''

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-4 px-6 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent'
      }`}
      style={{ 
        backgroundColor: isScrolled ? 'white' : colors.primary,
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Brand */}
        <Link 
          to="/" 
          onClick={handleNavClick}
          className="flex items-center space-x-3 group"
        >
          <img
            src={Logo}
            alt="TC Jewellers Logo"
            className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          {!isScrolled && (
            <span 
              className="hidden md:block text-xl font-light tracking-widest"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: colors.text,
              }}
            >
             
            </span>
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-8 font-medium items-center">
          <NavLink
            to="/"
            onClick={handleNavClick}
            className={({ isActive }) => 
              `hover:text-secondary transition-all duration-300 ${activeUnderline(isActive)}`
            }
            style={({ isActive }) => navLinkStyle(isActive)}
          >
            Home
          </NavLink>

          <NavLink
            to="/export"
            onClick={handleNavClick}
            className={({ isActive }) => 
              `hover:text-secondary transition-all duration-300 ${activeUnderline(isActive)}`
            }
            style={({ isActive }) => navLinkStyle(isActive)}
          >
            Export
          </NavLink>

          {/* Collection Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setShowCollection(true)}
            onMouseLeave={() => setShowCollection(false)}
          >
            <button
              style={{ 
                color: colors.text, 
                fontWeight: 500,
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '18px',
              }}
              className="hover:text-secondary transition-all duration-300 flex items-center space-x-1"
            >
              <span>Collection</span>
              <span className={`transform transition-transform duration-300 ${showCollection ? 'rotate-180' : ''}`}>
                ▾
              </span>
            </button>
            
            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-0 mt-2 py-3 w-56 bg-white shadow-2xl rounded-lg border border-gray-100 transition-all duration-300 ${
                showCollection 
                  ? 'opacity-100 visible translate-y-0' 
                  : 'opacity-0 invisible -translate-y-2'
              }`}
              style={{ zIndex: 1000 }}
            >
              {[
                { path: '/collection/judaical-products', label: 'Judaical Products' },
                { path: '/collection/polki-jewelry', label: 'Polki Jewelry' },
                { path: '/collection/diamond-jewelry', label: 'Diamond Jewelry' },
                { path: '/collection/gold-jewelry', label: 'Gold Jewelry' },
                { path: '/collection/silver-jewelry', label: 'Silver Jewelry' },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleNavClick}
                  className="block px-6 py-3 hover:bg-gray-50 transition-all duration-200 group"
                  style={{ 
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '16px',
                    color: colors.text,
                  }}
                >
                  <span className="group-hover:pl-2 transition-all duration-300">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/gold-scheme"
            onClick={handleNavClick}
            className={({ isActive }) => 
              `hover:text-secondary transition-all duration-300 ${activeUnderline(isActive)}`
            }
            style={({ isActive }) => navLinkStyle(isActive)}
          >
            Gold Scheme
          </NavLink>

          <NavLink
            to="/about"
            onClick={handleNavClick}
            className={({ isActive }) => 
              `hover:text-secondary transition-all duration-300 ${activeUnderline(isActive)}`
            }
            style={({ isActive }) => navLinkStyle(isActive)}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            onClick={handleNavClick}
            className={({ isActive }) => 
              `hover:text-secondary transition-all duration-300 ${activeUnderline(isActive)}`
            }
            style={({ isActive }) => navLinkStyle(isActive)}
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ color: colors.text }}
        >
          <div className="w-6 h-6 flex flex-col justify-center space-y-1">
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        <nav className="py-6 px-6 space-y-4">
          <MobileNavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </MobileNavLink>
          
          <MobileNavLink to="/export" onClick={() => setIsMobileMenuOpen(false)}>
            Export
          </MobileNavLink>

          {/* Mobile Collection Dropdown */}
          <div className="space-y-2">
            <button
              onClick={() => setShowCollection(!showCollection)}
              className="flex items-center justify-between w-full py-3 text-left"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '18px',
                color: colors.text,
              }}
            >
              <span>Collection</span>
              <span className={`transform transition-transform duration-300 ${showCollection ? 'rotate-180' : ''}`}>
                ▾
              </span>
            </button>
            
            {showCollection && (
              <div className="ml-4 space-y-2 border-l-2 border-gray-200 pl-4">
                {[
                  { path: '/collection/judaical-products', label: 'Judaical Products' },
                  { path: '/collection/polki-jewelry', label: 'Polki Jewelry' },
                  { path: '/collection/diamond-jewelry', label: 'Diamond Jewelry' },
                  { path: '/collection/gold-jewelry', label: 'Gold Jewelry' },
                  { path: '/collection/silver-jewelry', label: 'Silver Jewelry' },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block py-2 hover:pl-2 transition-all duration-200"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '16px',
                      color: colors.text,
                    }}
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <MobileNavLink to="/gold-scheme" onClick={() => setIsMobileMenuOpen(false)}>
            Gold Scheme
          </MobileNavLink>

          <MobileNavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>
            About Us
          </MobileNavLink>

          <MobileNavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
            Contact Us
          </MobileNavLink>
        </nav>
      </div>
    </header>
  )
}

// Mobile NavLink Component
const MobileNavLink = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={(e) => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onClick) onClick(e);
    }}
    className={({ isActive }) =>
      `block py-3 px-4 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-gray-50 font-semibold' 
          : 'hover:bg-gray-50'
      }`
    }
    style={({ isActive }) => ({
      color: isActive ? colors.secondary : colors.text,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '18px',
    })}
  >
    {children}
  </NavLink>
)

export default Header