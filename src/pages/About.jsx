import React from 'react';
import pic1 from '../assets/pic1.webp';
import pic2 from '../assets/pic2.webp';
import pic3 from '../assets/pic3.webp';
import pic4 from '../assets/pic4.webp';

/**
 * @param {string} imageUrl 
 * @param {string} title 
 * @param {React.ReactNode} children - The content (paragraphs, highlights) of the section.
 * @param {boolean} [imageLeft=false] - Toggles layout. true = image left, false = text left.
 */
function InfoSection({ imageUrl, title, children, imageLeft = false }) {
  const imageEl = (
    <div className="flex items-center justify-center h-[450px]">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover rounded-lg shadow-lg"
        onError={(e) => {
          e.target.src = 'https://placehold.co/600x450/eeeeee/cccccc?text=Image+Not+Found';
          e.target.alt = 'Placeholder Image';
        }}
      />
    </div>
  );

  const textEl = (
    <div className="flex flex-col justify-center py-8 md:py-0">
      <h3 className="font-serif text-3xl font-medium text-zinc-900 mb-4">{title}</h3>
      <div className="space-y-4 text-zinc-600">
        {children}
      </div>
    </div>
  );

  return (
    <section className="sticky top-0 min-h-screen flex items-center py-16">
      <div className="absolute inset-0 bg-[#F6F1E8]/90 backdrop-blur-sm z-0"></div>
      <div
        className="absolute inset-0 z-1"
        style={{
          backgroundImage: 'url(https://t3.ftcdn.net/jpg/03/32/87/22/360_F_332872243_WDUsMt48JbVoHqOaH3UFQLIG5dBUVlos.jpg)',
          backgroundRepeat: 'repeat',
          backgroundSize: '300px',
          backgroundBlendMode: 'multiply',
          opacity: 0.1,
        }}
      ></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {imageLeft ? imageEl : textEl}
          {imageLeft ? textEl : imageEl}
        </div>
      </div>
    </section>
  );
}

/**
 * Reusable component for the "Highlights" and "Insider Tip" subsections.
 * @param {string} title - The title of the highlight (e.g., "Highlights:").
 * @param {React.ReactNode} children - The content of the highlight.
 */
function Highlight({ title, children }) {
  return (
    <div className="pt-4 mt-4 border-t border-zinc-200">
      {title && <h4 className="font-semibold text-zinc-800 mb-1">{title}</h4>}
      <div className="text-sm">{children}</div>
    </div>
  );
}

/**
 * Reusable component for the address block.
 * @param {React.ReactNode} children 
 */
function Address({ children }) {
  return (
    <div className="pt-4 mt-4 border-t border-zinc-200">
      <p className="text-sm font-medium text-zinc-500">{children}</p>
    </div>
  );
}

function About() {
  return (
    <div className="antialiased text-zinc-800 bg-[#F6F1E8] font-sans">
      <nav className="text-sm text-gray-600 px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 max-w-7xl mx-auto" aria-label="Breadcrumb">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <a href="/" className="hover:underline">Home</a>
            <svg className="w-3 h-3 mx-2 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" /></svg>
          </li>
          <li className="flex items-center">
            <a href="/about" className="text-gray-400" aria-current="page">About Us</a>
          </li>
        </ol>
      </nav>

      <header className="text-center px-4 pt-24 md:pt-32 pb-12 md:pb-16 max-w-7xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-zinc-900 mb-6 max-w-5xl mx-auto">
          TC Jewellers & KYAT Gold Scheme
        </h1>
        <p className="max-w-5xl mx-auto text-base text-zinc-600 tracking-wide">
          Welcome to TC Jewellers, where tradition meets modern elegance. Nestled in the heart of Jaipur, we celebrate the city's rich heritage of craftsmanship and traditional artistry. Explore our collections of premium gold, diamond, and silver jewellery, and discover the smart way to save with the KYAT Gold Scheme.
        </p>
      </header>

      <div className="text-center py-4">
        <span className="text-4xl text-zinc-300" aria-hidden="true">❈</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <InfoSection
          title="TC Jewellers Jaipur – Celebrating the Timeless Art of Jewellery Heritage"
          imageUrl={pic1}
          imageLeft={true}
        >
          <p>
            Nestled in the heart of Jaipur, TC Jewellers celebrates the city's rich heritage of craftsmanship, timeless elegance, and traditional artistry — blending heritage designs with modern luxury for every jewellery lover.
          </p>
          <p>
            Discover exquisite gold, diamond, and silver jewellery crafted with timeless elegance.
          </p>
          <Highlight title="Highlights:">
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Premium Gold & Diamond Jewellery</li>
              <li>Bridal & Occasion Collections</li>
              <li>Modern Luxury with Traditional Heritage</li>
              <li>Trusted Craftsmanship & Timeless Quality</li>
            </ul>
          </Highlight>
          <p className="mt-4">
            Whether you are looking for a statement bridal piece or a meaningful gift, TC Jewellers offers jewellery that celebrates emotions and everlasting beauty.
          </p>
          <Address>
            31/07/04, Swarn Path, Mansarovar, Jaipur
          </Address>
        </InfoSection>

        <InfoSection
          title="A Proud Moment for TC Jewellers & KYAT Gold Scheme"
          imageUrl={pic2}
          imageLeft={false}
        >
          <p>
            A milestone moment for TC Jewellers as the visionary behind the KYAT Gold Scheme receives the prestigious Global Business Award (GBA) 2024 from Bollywood actress Jacqueline Fernandez.
          </p>
          <p>
            This award celebrates innovation, customer trust, and excellence in the jewellery industry, recognizing KYAT Gold Scheme as a trusted and customer-friendly gold savings initiative.
          </p>
          <p>
            This recognition reflects our commitment to trust, purity, customer satisfaction, and creating smart jewellery saving solutions for every family.
          </p>
          <p className="font-medium text-zinc-800">
            Thank you to all our valued customers for being a part of our golden journey.
          </p>
          <Highlight>
            <p className="italic text-zinc-700">TC Jewellers – Turning Dreams into Golden Memories.</p>
            <p className="italic text-zinc-700 mt-1">KYAT Gold Scheme – A Smart Step Towards Your Golden Future.</p>
          </Highlight>
        </InfoSection>

        <InfoSection
          title="Buy Authentic MMTC Gold & Silver Coins at TC Jewellers, Jaipur"
          imageUrl={pic3}
          imageLeft={true}
        >
          <p>
            We are proud to be an MMTC Authorised Partner Jeweller, offering premium MMTC Gold Coins and Silver Coins with guaranteed purity and trust.
          </p>
          <p>
            Whether you are investing for the future or gifting prosperity to your loved ones, MMTC coins are the perfect symbol of wealth, blessings, and elegance.
          </p>
          <Highlight title="Why Choose MMTC Coins from TC Jewellers?">
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>100% Trusted Purity</li>
              <li>24K 999.9+ Purest Gold</li>
              <li>BIS Hallmarked Precious Metals</li>
              <li>Secure Investment Option</li>
              <li>Perfect for Festivals & Corporate Gifting</li>
            </ul>
          </Highlight>
          <p className="mt-4 font-medium">
            Invest in purity. Celebrate with trust.
          </p>
          <Address>
            31/07/04, Swarn Path, Mansarovar, Jaipur
          </Address>
        </InfoSection>

        <InfoSection
          title="KYAT Jewels – Your Destination for Premium Silver Jewellery & Elegant Gift Items"
          imageUrl={pic4}
          imageLeft={false}
        >
          <p>
            Discover beautifully crafted 925 silver jewellery, designed for modern elegance and timeless style. From delicate rings, bracelets, pendants, earrings, anklets, and rakhis to exclusive silver gift items — KYAT Jewels brings luxury and emotions together in every design.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2 text-zinc-600">
            <li>Premium 925 Silver Jewellery</li>
            <li>Perfect Gift Items for Every Occasion</li>
            <li>Stylish, Elegant & Trendy Designs</li>
            <li>Easy Online Shopping Experience</li>
            <li>Crafted for Everyday Shine & Special Moments</li>
          </ul>
          <p className="mt-4">
            Whether you're gifting someone special or shopping for yourself, KYAT Jewels offers jewellery that reflects beauty, emotions, and modern sophistication.
          </p>
          <p className="text-sm font-medium">
            KYAT Jewels - <a href="https://www.kyatgold.com/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">https://www.kyatgold.com/</a>
          </p>

          <Highlight title="KYAT GOLD SCHEME – Save Today, Shine Tomorrow.">
            <p className="mt-2">
              Start your golden journey with TC Jewellers and turn small monthly savings into timeless gold jewellery. Our Gold Scheme is designed to make your dream jewellery affordable, secure, and rewarding.
            </p>
            <p className="font-semibold mt-3 mb-1">Why Choose KYAT Gold Scheme?</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Flexible monthly installments</li>
              <li>Secure & transparent process</li>
              <li>Lock gold value smartly</li>
              <li>Redeem anytime with stunning jewellery</li>
            </ul>
            <p className="mt-3 font-medium text-zinc-800">100% Purity. Trusted Value.</p>
            <p>Invest in elegance with hallmarked gold jewellery crafted for your precious moments.</p>
            <p className="mt-2 font-medium text-zinc-800">Start your Gold Journey Today.<br/><span className="font-normal text-zinc-600">A little saving today for a lifetime of shine.</span></p>
          </Highlight>
          
          <Address>
            31/07/04, Swarn Path, Mansarovar, Jaipur
          </Address>
        </InfoSection>
 
      </main>

      <div className="relative z-10 bg-[#F6F1E8]">
        <section className="text-center px-4 py-16 max-w-3xl mx-auto">
          <div>
            <h2 className="font-serif text-3xl font-medium text-zinc-900 mb-4">
              Begin Your Journey With Us
            </h2>
            <p className="text-zinc-600">
              Visit our store to experience the finest craftsmanship and secure your golden future with the KYAT Gold Scheme. We look forward to welcoming you.
            </p>
          </div>
        </section>
      </div>

    </div>
  );
}

export default About;
