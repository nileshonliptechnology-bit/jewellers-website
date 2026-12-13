import React from "react";
import { Link } from "react-router-dom";
import footer_img from "../assets/footer_bg.webp";

function Footer() {
  return (
    <footer
      className="relative pt-16 pb-8 px-4 sm:px-8 min-h-0"
      style={{
        color: "#362310",
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      {/* Full Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${footer_img})`,
        }}
      >
        {/* Dark Overlay for Better Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/90"></div>
        {/* Gold Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#e6d5bc]/60 via-[#d8c4a8]/40 to-transparent"></div>
      </div>

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-60 z-20"></div>
      
      {/* Background Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 50 L60 40 L70 50 L60 60 Z' fill='%23d4af37' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px'
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Footer Header - More Compact */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white tracking-wide">
            TC JEWELLERS
          </h2>
          <div className="w-24 h-0.5 bg-yellow-400 mx-auto mb-4"></div>
          <p className="text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
            Where Tradition Meets Timeless Elegance
          </p>
        </div>

        {/* Footer Main Content - More Compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-xl mb-4 text-white border-b border-yellow-400/30 pb-2 tracking-wide">
              OUR LEGACY
            </h3>
            <p className="text-base leading-relaxed mb-4 text-white/90">
              Since 2018, TC Jewellers has been a trusted name in Mansarovar, Jaipur.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-xl mb-4 text-white border-b border-yellow-400/30 pb-2 tracking-wide">
              EXPLORE
            </h3>
            <ul className="space-y-2 text-base">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Export', path: '/export' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Gallery', path: '#' },
                { name: 'Testimonials', path: '#' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-white/80 hover:text-yellow-400 transition-all duration-200 py-2 border-b border-white/5 hover:border-yellow-400/20"
                  >
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 transform group-hover:scale-110"></span>
                    <span className="transform group-hover:translate-x-1 transition-transform duration-200 text-sm">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-semibold text-xl mb-4 text-white border-b border-yellow-400/30 pb-2 tracking-wide">
              COLLECTIONS
            </h3>
            <ul className="space-y-2 text-base">
              {[
                { name: 'Judaical Products', path: '/collection/judaical-products' },
                { name: 'Polki Jewelry', path: '/collection/polki-jewelry' },
                { name: 'Diamond Jewelry', path: '/collection/diamond-jewelry' },
                { name: 'Gold Jewelry', path: '/collection/gold-jewelry' }, 
                { name: 'Silver Jewelry', path: '/collection/silver-jewelry' },
                { name: 'Bridal Collection', path: '#' }
              ].map((category) => (
                <li key={category.name}>
                  <Link 
                    to={category.path} 
                    className="group flex items-center text-white/80 hover:text-yellow-400 transition-all duration-200 py-2 border-b border-white/5 hover:border-yellow-400/20"
                  >
                    <span className="w-1.5 h-0.5 bg-yellow-400 mr-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:scale-x-110"></span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-200 text-sm">
                      {category.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-xl mb-4 text-white border-b border-yellow-400/30 pb-2 tracking-wide">
              VISIT US
            </h3>
            <div className="space-y-4 text-base">
              <div className="group cursor-pointer border-b border-white/5 hover:border-yellow-400/20 pb-3">
                <div className="font-semibold text-yellow-400 mb-1 tracking-wide text-sm">Showroom</div>
                <div className="text-white/80 group-hover:text-white transition-colors duration-200 text-sm">
                  31/07/04, Swarn Path, Mansarovar Sector 3, Mansarovar, Jaipur, Rajasthan 302020
                </div>
              </div>
              
              <div className="group cursor-pointer border-b border-white/5 hover:border-yellow-400/20 pb-3">
                <div className="font-semibold text-yellow-400 mb-1 tracking-wide text-sm">Call Us</div>
                <div className="text-white/80 group-hover:text-white transition-colors duration-200 text-sm">
                  +91 92514 54677 , +91 9119332211
                </div>
                <div className="text-white/70 text-xs mt-1">
                  7 Days open
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="font-semibold text-yellow-400 mb-1 tracking-wide text-sm">Email</div>
                <div className="text-white/80 group-hover:text-white transition-colors duration-200 text-sm">
                  info.tcjewellers@gmail.com
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust & Quality Section - More Compact */}
        <div className="border-t border-yellow-400/30 pt-12 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-wide">EXCELLENCE COMMITMENT</h3>
            <div className="w-16 h-0.5 bg-yellow-400 mx-auto"></div>
            <p className="mt-4 text-amber-300">Free shipping will be changed to Trusted by 15k+ Customers
</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Hallmarked Gold', desc: 'BIS Certified' },
              { title: 'Certified Diamonds', desc: 'IGI & GIA' },
              { title: 'Secure Payment', desc: '100% Protected' },
              { title: 'Free Shipping', desc: 'Pan India' }
            ].map((feature) => (
              <div key={feature.title} className="text-center group p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-yellow-400/30">
                <div className="text-white font-semibold text-sm mb-2 tracking-wide group-hover:text-yellow-400 transition-colors duration-300">
                  {feature.title}
                </div>
                <div className="text-yellow-400/80 text-xs">{feature.desc}</div>
                <div className="w-0 h-0.5 bg-yellow-400 mx-auto mt-2 group-hover:w-8 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Subscription - More Compact */}
        <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 mb-12 border border-yellow-400/20">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-wide">STAY CONNECTED</h3>
            <p className="text-white/80 text-base mb-6 max-w-md mx-auto leading-relaxed">
              Exclusive updates on new collections and special offers
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-yellow-400/30 text-white placeholder-white/60 focus:outline-none focus:border-yellow-400 transition-all duration-300 text-sm"
              />
              <button className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm tracking-wide">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

    
    </footer>
  );
}

export default Footer;