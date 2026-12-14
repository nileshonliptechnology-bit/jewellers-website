import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import colors from "../utils/colors";
import bg_Video from "../assets/pexels-silverjohny.mov";
import bg_img from "../assets/pexels-silverjohny11.webp";
import bridal_bg_img from "../assets/bg_img5.webp"; 
import collection1_img from "../assets/collection-1.webp";
import collection2_img from "../assets/collection-2.webp";
import collection3_img from "../assets/collection-3.webp";
import fusion_bg_img from "../assets/fusion-tradition-bg.webp"; 
import pattern_img from "../assets/decorative-pattern.webp"; 
import customer_img from "../assets/customer-priya.webp"; 
import bg_img1 from "../assets/pexels-silverjohny.webp";
import Review from "../assets/Review-Collage.webp";
const Home = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqs = [
    {
      question: "Where is TC Jewellers location in Jaipur?",
      answer: "We are at 31/07/04, Swarn Path, Mansarovar Sector 3, Mansarovar, Jaipur 302020.",
    },
    {
      question: "Is your gold jewellery HUID or BIS hallmarked?",
      answer: "Yes. Every gold ornament carries BIS hallmark and a 6-digit HUID number, which you can check on the BIS CARE app.",
    },
    {
      question: "What are your shop timings?",
      // TODO: Confirm shop timings
      answer: "We are open from 10:00 AM - 8:00 PM, 7 days open.",
    },
    {
      question: "Do you sell silver payal and sterling silver jewellery?",
      answer: "Yes. We have silver payal, bichiya, kada and chains, plus 925 sterling silver rings, earrings and pendants.",
    },
    {
      question: "Do you have a gold saving scheme?",
      // TODO: Add 1-2 lines about the gold saving scheme: duration and benefit
      answer: "Yes. [TODO: Add 1-2 lines about the scheme: duration and benefit.]",
    },
    {
      question: "How can I check today's gold rate?",
      // TODO: Add answer for how customers can check today's gold rate
      answer: "[TODO: Add details on how customers can check today's gold rate.]",
    },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      offset: 100
    });
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section with Video Background */}
      <section 
        className="relative h-screen w-full overflow-hidden"
        data-aos="fade-in"
        data-aos-delay="200"
      >
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src={bg_Video} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6 lg:px-8">
          <p
            className="text-sm sm:text-base md:text-lg uppercase tracking-[0.2em] mb-3 sm:mb-4 font-medium"
            data-aos="fade-up"
            data-aos-delay="300"
            style={{
              color: "#e6c98b",
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            }}
          >
            Tradition Forged in Brilliance
          </p>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-delay="400"
            style={{
              color: colors.white || "#ffffff",
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              letterSpacing: "0.05em",
            }}
          >
            TC Jewellers - Trusted Jewellery Showroom in Jaipur
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl px-4 mb-6 sm:mb-8"
            data-aos="fade-up"
            data-aos-delay="600"
            style={{
              color: colors.white || "#ffffff",
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              letterSpacing: "0.03em",
              lineHeight: "1.6",
            }}
          >
            Jewellery that transcends time. Celebrate your Legacy, one exquisite
            piece at a time.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center gap-4"
            data-aos="fade-up"
            data-aos-delay="750"
          >
            <a
              href="https://maps.app.goo.gl/D6tDEqQEg3yiE2P56?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-medium tracking-wider uppercase transition-all duration-300 border border-[#e6c98b] bg-[#e6c98b] text-[#1a1a1a] hover:bg-transparent hover:text-white"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              }}
            >
              Visit Our Store
            </a>
            <a
              href="https://wa.me/919251454677"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-medium tracking-wider uppercase transition-all duration-300 border border-white text-white hover:bg-white hover:text-[#1a1a1a]"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Second Section - Heritage & Artistry */}
      <section
        className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
        style={{ minHeight: "auto" }}
      >
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bg_img1})`,
            opacity: "0.3",
            zIndex: "0",
          }}
        ></div>

        {/* Overlay for better text readability */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "#f5f2ed",
            opacity: "0.7",
            zIndex: "1",
          }}
        ></div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Main Heading */}
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 px-2"
            data-aos="fade-up"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#5a4a3a",
              letterSpacing: "0.03em",
              lineHeight: "1.3",
            }}
          >
            Gold, Diamond & Silver Jewellery in Jaipur
          </h2>

          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 px-2"
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#5a4a3a",
              letterSpacing: "0.02em",
            }}
          >
            Where Craftsmanship Meets Trust
          </p>

          {/* Decorative Divider */}
          <div 
            className="flex items-center justify-center mb-8 sm:mb-10 md:mb-12"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <div
              style={{
                width: "80px",
                height: "1px",
                backgroundColor: "#5a4a3a",
              }}
              className="sm:w-32 md:w-40"
            ></div>
            <div
              style={{
                width: "6px",
                height: "6px",
                backgroundColor: "#5a4a3a",
                borderRadius: "50%",
                margin: "0 10px",
              }}
              className="sm:w-2 sm:h-2 sm:mx-4"
            ></div>
            <div
              style={{
                width: "80px",
                height: "1px",
                backgroundColor: "#5a4a3a",
              }}
              className="sm:w-32 md:w-40"
            ></div>
          </div>

          {/* Description Text */}
          <p
            className="text-sm sm:text-base md:text-lg leading-relaxed max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto px-4"
            data-aos="fade-up"
            data-aos-delay="600"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#5a4a3a",
              lineHeight: "1.8",
              letterSpacing: "0.01em",
            }}
          >
            TC Jewellers is a jewellery shop in Mansarovar, Jaipur, serving families since 2018. Visit our showroom on Swarn Path, Mansarovar Sector 3, to explore BIS hallmark 22K gold jewellery, our EMOR diamond collection, silver and 925 sterling silver jewellery, and bridal sets for every occasion. Explore full range of MMTC Gold and Silver Coins and bars. We are authorised dealer of MMTC - Pamp.
          </p>
        </div>
      </section>

      {/* Third Section - Full Background Image */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          height: "60vh",
          minHeight: "400px",
        }}
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        {/* Full Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bg_img})`,
            backgroundAttachment: "scroll",
          }}
        ></div>

        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          }}
        ></div>

        {/* Optional: Content on top of image */}
        <div className="relative z-10 flex items-center justify-center h-full">
          {/* Add any content here if needed */}
        </div>
      </section>

      {/* Fourth Section - Statistics with Background Image */}
      <section
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
        style={{ minHeight: "auto" }}
      >
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bg_img1})`,
            opacity: "0.2",
            zIndex: "0",
          }}
        ></div>

        {/* Light Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "#f5f2ed",
            opacity: "0.85",
            zIndex: "1",
          }}
        ></div>

        {/* Statistics Content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-10 text-center">
            {/* Stat 1 - Designs */}
            <div 
              className="flex flex-col items-center px-2"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h3
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                10k +
              </h3>
              <p
                className="text-xs sm:text-sm md:text-base lg:text-lg"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                Designs
              </p>
            </div>

            {/* Stat 2 - Happy Customers */}
            <div 
              className="flex flex-col items-center px-2"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h3
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                15k +
              </h3>
              <p
                className="text-xs sm:text-sm md:text-base lg:text-lg"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                Happy Customers
              </p>
            </div>

            {/* Stat 3 - Google Rating */}
            {/* TODO: Add Google reviews page link */}
            <a
              href="#"
              className="flex flex-col items-center px-2 hover:opacity-80 transition-opacity"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <h3
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                4.9
              </h3>
              <p
                className="text-xs sm:text-sm md:text-base lg:text-lg underline underline-offset-4"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                Google Rating
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Fifth Section - Bridal Collection with Full Background Image */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "100vh" }}
        data-aos="fade-in"
      >
        {/* Full Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bridal_bg_img})`,
            backgroundPosition: "center center",
          }}
        ></div>

        {/* Dark Overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.25)",
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-screen text-center px-4 sm:px-6 md:px-8 py-16 sm:py-20">
          {/* Top Decorative Line */}
          <div
            className="mb-6 sm:mb-8"
            data-aos="fade-down"
            data-aos-delay="300"
            style={{
              width: "100px",
              height: "1px",
              backgroundColor: "#ffffff",
              opacity: "0.6",
            }}
          ></div>

          {/* Brand Name */}
          <h3
            className="text-xl sm:text-2xl md:text-3xl mb-4 sm:mb-6"
            data-aos="fade-up"
            data-aos-delay="400"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#ffffff",
              letterSpacing: "0.1em",
              fontWeight: "400",
            }}
          >
            TC JEWELLERS
          </h3>

          {/* Main Title - Bridal Jewellery in Jaipur */}
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 leading-tight px-4"
            data-aos="zoom-in"
            data-aos-delay="600"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#ffffff",
              letterSpacing: "0.05em",
              fontStyle: "italic",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Bridal Jewellery in Jaipur
          </h2>

          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl px-4 mb-8"
            data-aos="fade-up"
            data-aos-delay="800"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#ffffff",
              letterSpacing: "0.03em",
              lineHeight: "1.6",
              fontWeight: "300",
              textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
            }}
          >
            Gold, polki and diamond bridal sets that make every bride feel like royalty.
          </p>

          <a
            href="/bridal-jewellery-jaipur/"
            data-aos="fade-up"
            data-aos-delay="900"
            className="px-8 py-3.5 rounded-full text-sm sm:text-base font-medium tracking-wider uppercase transition-all duration-300 border border-[#e6c98b] bg-[#e6c98b] text-[#1a1a1a] hover:bg-transparent hover:text-white"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
            }}
          >
            Explore Bridal Collection
          </a>

          {/* Bottom Decorative Line */}
          <div
            className="mt-6 sm:mt-8"
            data-aos="fade-up"
            data-aos-delay="1000"
            style={{
              width: "100px",
              height: "1px",
              backgroundColor: "#ffffff",
              opacity: "0.6",
            }}
          ></div>
        </div>
      </section>
  
      {/* Sixth Section - Where Stories Begin with Arch Frames */}
      <section
        className="relative w-full overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24"
        style={{
          minHeight: "auto",
          backgroundColor: "#f5f2ed",
        }}
      >
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bg_img1})`,
            opacity: "0.15",
            zIndex: "0",
          }}
        ></div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Section Heading */}
          <div 
            className="text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20"
            data-aos="fade-up"
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                letterSpacing: "0.03em",
              }}
            >
              Where Stories Begin
            </h2>
            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                letterSpacing: "0.02em",
              }}
            >
              Explore Collections that Capture Every Occasion
            </p>

            {/* Decorative Divider with Diamond */}
            <div className="flex items-center justify-center">
              <div
                style={{
                  width: "100px",
                  height: "1px",
                  background: "linear-gradient(to right, transparent, #5a4a3a, transparent)",
                }}
                className="sm:w-32 md:w-48"
              ></div>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: "#d4a574",
                  transform: "rotate(45deg)",
                  margin: "0 12px",
                  boxShadow: "0 0 10px rgba(212, 165, 116, 0.5)",
                }}
              ></div>
              <div
                style={{
                  width: "100px",
                  height: "1px",
                  background: "linear-gradient(to left, transparent, #5a4a3a, transparent)",
                }}
                className="sm:w-32 md:w-48"
              ></div>
            </div>
          </div>

          {/* Four Arch-Framed Collection Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">
            {/* Card 1 - EMOR Diamond Collection */}
            {/* TODO: Replace collection1_img - current image has an iStock watermark */}
            <a
              href="/diamond-jewellery-jaipur/"
              className="group flex flex-col items-center justify-start"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div
                className="relative w-full max-w-sm"
                style={{
                  padding: "12px",
                  background: "linear-gradient(135deg, #f4e4c1, #e6d5b8)",
                  borderRadius: "12px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15), inset 0 1px 5px rgba(255,255,255,0.5)",
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: "3/4",
                    clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                    background: "linear-gradient(180deg, #8b6914, #d4a574)",
                    padding: "4px",
                  }}
                >
                  <div
                    style={{
                      clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                      width: "100%",
                      height: "100%",
                      position: "relative",
                    }}
                  >
                    <img
                      src={collection1_img}
                      alt="EMOR Diamond Collection"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60px",
                    height: "3px",
                    background: "linear-gradient(to right, transparent, #d4a574, transparent)",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>

              <h3
                className="mt-6 text-xl sm:text-2xl font-bold text-center"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                EMOR Diamond Collection
              </h3>
              <p
                className="mt-2 text-sm sm:text-base text-center px-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                Certified diamond rings, earrings and pendants.
              </p>
            </a>

            {/* Card 2 - Gold Jewellery Collection */}
            {/* TODO: Replace collection2_img - current image has an iStock watermark */}
            <a
              href="/gold-jewellery-jaipur/"
              className="group flex flex-col items-center justify-start"
              data-aos="fade-up"
              data-aos-delay="350"
            >
              <div
                className="relative w-full max-w-sm"
                style={{
                  padding: "12px",
                  background: "linear-gradient(135deg, #f4e4c1, #e6d5b8)",
                  borderRadius: "12px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15), inset 0 1px 5px rgba(255,255,255,0.5)",
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: "3/4",
                    clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                    background: "linear-gradient(180deg, #8b6914, #d4a574)",
                    padding: "4px",
                  }}
                >
                  <div
                    style={{
                      clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                      width: "100%",
                      height: "100%",
                      position: "relative",
                    }}
                  >
                    <img
                      src={collection2_img}
                      alt="Gold Jewellery Collection"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60px",
                    height: "3px",
                    background: "linear-gradient(to right, transparent, #d4a574, transparent)",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>

              <h3
                className="mt-6 text-xl sm:text-2xl font-bold text-center"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                Gold Jewellery Collection
              </h3>
              <p
                className="mt-2 text-sm sm:text-base text-center px-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                BIS hallmark necklace sets, bangles, jhumkas and chains.
              </p>
            </a>

            {/* Card 3 - 925 Sterling Silver Jewellery */}
            <a
              href="/silver-jewellery-jaipur/"
              className="group flex flex-col items-center justify-start"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div
                className="relative w-full max-w-sm"
                style={{
                  padding: "12px",
                  background: "linear-gradient(135deg, #f4e4c1, #e6d5b8)",
                  borderRadius: "12px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15), inset 0 1px 5px rgba(255,255,255,0.5)",
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: "3/4",
                    clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                    background: "linear-gradient(180deg, #8b6914, #d4a574)",
                    padding: "4px",
                  }}
                >
                  <div
                    className="relative"
                    style={{
                      clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    <img
                      src={collection3_img}
                      alt="925 Sterling Silver Jewellery"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60px",
                    height: "3px",
                    background: "linear-gradient(to right, transparent, #d4a574, transparent)",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>

              <h3
                className="mt-6 text-xl sm:text-2xl font-bold text-center"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                925 Sterling Silver Jewellery
              </h3>
              <p
                className="mt-2 text-sm sm:text-base text-center px-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                Silver Anklet, Rings , Sets & Rajpooti Jewellery.
              </p>
            </a>

            {/* Card 4 - Gold Rajputi Jewellery */}
            {/* TODO: Replace placeholder image (collection1_img) with real Gold Rajputi Jewellery photo */}
            <a
              href="/gold-rajputi-jewellery/"
              className="group flex flex-col items-center justify-start"
              data-aos="fade-up"
              data-aos-delay="650"
            >
              <div
                className="relative w-full max-w-sm"
                style={{
                  padding: "12px",
                  background: "linear-gradient(135deg, #f4e4c1, #e6d5b8)",
                  borderRadius: "12px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15), inset 0 1px 5px rgba(255,255,255,0.5)",
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: "3/4",
                    clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                    background: "linear-gradient(180deg, #8b6914, #d4a574)",
                    padding: "4px",
                  }}
                >
                  <div
                    className="relative"
                    style={{
                      clipPath: "polygon(0% 10%, 10% 0%, 30% 0%, 50% 0%, 70% 0%, 90% 0%, 100% 10%, 100% 100%, 0% 100%)",
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    <img
                      src={collection1_img}
                      alt="Gold Rajputi Jewellery"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60px",
                    height: "3px",
                    background: "linear-gradient(to right, transparent, #d4a574, transparent)",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>

              <h3
                className="mt-6 text-xl sm:text-2xl font-bold text-center"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                  letterSpacing: "0.02em",
                }}
              >
                Gold Rajputi Jewellery
              </h3>
              <p
                className="mt-2 text-sm sm:text-base text-center px-2"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                  color: "#5a4a3a",
                }}
              >
                Aad , Ponchi , Bangdi and all Rajputi Jewellery .
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Section 5A - MMTC-PAMP Authorised Dealer */}
      <section
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
        style={{ backgroundColor: "#f5f2ed" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div data-aos="fade-right">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                letterSpacing: "0.03em",
              }}
            >
              We Are MMTC-PAMP Authorised Dealer
            </h2>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                lineHeight: "1.8",
              }}
            >
              TC Jewellers, Mansarovar is an authorised dealer of MMTC-PAMP gold and silver coins and bars. MMTC-PAMP is India's only LBMA-accredited gold and silver Good Delivery refiner. Its coins and bars offer 999.9+ purity and come in certified packaging with a unique number. Perfect for gifting, weddings, Dhanteras, Akshaya Tritiya and investment.
            </p>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                lineHeight: "1.8",
              }}
            >
              You can buy coins and bars through our app or visit our showroom.
            </p>
            <a
              href="/mmtc-pamp-gold-silver-coins-jaipur"
              className="inline-block px-7 py-3 rounded-full text-sm sm:text-base font-medium tracking-wider uppercase transition-all duration-300 border border-[#5a4a3a] bg-[#5a4a3a] text-white hover:bg-transparent hover:text-[#5a4a3a]"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              }}
            >
              Explore MMTC-PAMP Coins
            </a>
          </div>

          <div className="flex justify-center" data-aos="fade-left" data-aos-delay="200">
            {/* TODO: Replace placeholder image (collection2_img) with real photo of MMTC-PAMP coins at store or dealer certificate */}
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-xl border border-[#d4a574]/40">
              <img
                src={collection2_img}
                alt="MMTC-PAMP gold and silver coins at TC Jewellers, Mansarovar, Jaipur"
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5B - Buy Online */}
      <section
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div data-aos="fade-up">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                letterSpacing: "0.03em",
              }}
            >
              Buy Jewellery & MMTC-PAMP Coins and Bars Online
            </h2>
            <p
              className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 sm:mb-12"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                lineHeight: "1.8",
              }}
            >
              Shop from the comfort of your home. Explore TC Jewellers' jewellery collections online, or order MMTC-PAMP gold and silver coins and bars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card 1 - Online Jewellery */}
            <div
              className="p-8 rounded-xl border border-[#d4a574]/40 shadow-md flex flex-col justify-between items-center text-center"
              style={{ backgroundColor: "#f5f2ed" }}
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                    color: "#5a4a3a",
                  }}
                >
                  ONLINE JEWELLERY
                </h3>
                <p
                  className="text-sm sm:text-base mb-6"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                    color: "#5a4a3a",
                  }}
                >
                  Gold, diamond and silver jewellery for every occasion.
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/D6tDEqQEg3yiE2P56?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 border border-[#5a4a3a] bg-[#5a4a3a] text-white hover:bg-transparent hover:text-[#5a4a3a]"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                }}
              >
                Shop Jewellery Online
              </a>
            </div>

            {/* Card 2 - MMTC-PAMP Coins & Bars */}
            <div
              className="p-8 rounded-xl border border-[#d4a574]/40 shadow-md flex flex-col justify-between items-center text-center"
              style={{ backgroundColor: "#f5f2ed" }}
              data-aos="fade-up"
              data-aos-delay="350"
            >
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                    color: "#5a4a3a",
                  }}
                >
                  MMTC-PAMP COINS & BARS
                </h3>
                <p
                  className="text-sm sm:text-base mb-6"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                    color: "#5a4a3a",
                  }}
                >
                  999.9+ pure gold and silver coins and bars.
                </p>
              </div>
              <a
                href="https://www.kyatgold.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 border border-[#5a4a3a] bg-[#5a4a3a] text-white hover:bg-transparent hover:text-[#5a4a3a]"
                style={{
                  fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                }}
              >
                Buy MMTC-PAMP Coins & Bars
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 - Fusion of Tradition & Modernity */}
      <section 
        className="relative w-full overflow-hidden min-h-screen bg-gradient-to-br from-gray-900 to-black"
        data-aos="fade-in"
      >
        {/* Background with Enhanced Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: `url(${fusion_bg_img})`,
          }}
        >
          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40"></div>
        </div>

        {/* Animated Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full opacity-60 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-400 rounded-full opacity-40 animate-pulse delay-300"></div>
          <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-yellow-400 rounded-full opacity-50 animate-pulse delay-700"></div>
        </div>

        {/* Enhanced Pattern Overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 opacity-20"
          style={{
            height: "40%",
            backgroundImage: `url(${pattern_img})`,
            backgroundRepeat: "repeat-x",
            backgroundPosition: "bottom center",
            backgroundSize: "auto 120%",
            maskImage: "linear-gradient(to top, black 20%, transparent 100%)",
          }}
        ></div>

        {/* Content Container */}
        <div className="relative z-10 h-full min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Side - Visual Element */}
              <div 
                className="hidden lg:flex items-center justify-center"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <div className="relative w-80 h-80 rounded-full border-2 border-yellow-400/30 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-yellow-400/20 animate-spin-slow"></div>
                  <div className="text-yellow-400 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-yellow-400/10 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                    <p className="text-sm font-light tracking-widest">TC JEWELLERS</p>
                  </div>
                </div>
              </div>

              {/* Right Side - Enhanced Text Content */}
              <div className="px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                {/* Section Badge */}
                <div 
                  className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 mb-8"
                  data-aos="fade-right"
                  data-aos-delay="200"
                >
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></span>
                  <span className="text-yellow-400 text-sm font-light tracking-widest">HERITAGE MEETS INNOVATION</span>
                </div>

                <h2
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
                  data-aos="fade-up"
                  data-aos-delay="400"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    textShadow: "0 4px 8px rgba(0,0,0,0.6)",
                  }}
                >
                  <span className="text-yellow-400 inline-block transform hover:scale-105 transition-transform duration-300">
                    Fusion of Tradition & Modernity
                  </span>
                </h2>

                <div className="space-y-6 max-w-2xl">
                  {/* TODO: Confirm wording for "Our gold, silver and EMOR diamond collections bring together..." */}
                  <p
                    className="text-lg sm:text-xl md:text-2xl leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay="600"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#ffffff",
                      lineHeight: "1.8",
                      letterSpacing: "0.01em",
                      textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
                    }}
                  >
                    At <span className="text-yellow-400 font-semibold">TC Jewellers</span>, we blend Rajasthan's heritage craftsmanship with modern design. Our gold, silver and EMOR diamond collections bring together the artistry of Kundan-Meenakari and the clean lines today's buyers love - made for weddings, festivals and everyday wear.
                  </p>
                </div>

                {/* Enhanced Decorative Divider */}
                <div 
                  className="mt-10 flex items-center space-x-4"
                  data-aos="fade-up"
                  data-aos-delay="1000"
                >
                  <div className="w-20 h-px bg-gradient-to-r from-yellow-400 to-transparent"></div>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <div className="w-20 h-px bg-gradient-to-l from-yellow-400 to-transparent"></div>
                </div>

                {/* Call to Action Button */}
                <div 
                  className="mt-12"
                  data-aos="fade-up"
                  data-aos-delay="1200"
                >
                  <button className="group relative px-8 py-4 border border-yellow-400 bg-yellow-400/10 backdrop-blur-sm rounded-full overflow-hidden transition-all duration-300 hover:bg-yellow-400/20">
                    <span className="text-yellow-400 font-light tracking-widest text-sm group-hover:scale-105 transition-transform duration-300">
                      EXPLORE OUR COLLECTION
                    </span>
                    <div className="absolute inset-0 bg-yellow-400/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 - Testimonial with Decorative Bottom Pattern */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f2ed",
        }}
      >
        {/* Background Pattern with Subtle Opacity */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${pattern_img})`,
            backgroundSize: "300px",
            opacity: "0.3",
          }}
        ></div>

        {/* Content Container */}
        <div className="relative z-10 h-full min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Left Side - Enhanced Visual Elements */}
              <div 
                className="hidden lg:flex flex-col items-center justify-center relative"
                data-aos="fade-right"
                data-aos-delay="400"
              >
                {/* Main Decorative Frame with Animation */}
                <div
                  className="relative transform hover:scale-105 transition-transform duration-700"
                  style={{
                    width: "420px",
                    height: "520px",
                    background: "linear-gradient(135deg, #f4e4c1, #e6d5b8, #f4e4c1)",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: `
                      0 25px 50px rgba(0,0,0,0.15), 
                      inset 0 1px 5px rgba(255,255,255,0.5),
                      0 0 0 1px rgba(212, 165, 116, 0.1)
                    `,
                  }}
                >
                  {/* Inner Arch Frame with Enhanced Border */}
                  <div
                    className="relative overflow-hidden w-full h-full"
                    style={{
                      clipPath: "polygon(0% 12%, 12% 0%, 30% 0%, 50% 0%, 70% 0%, 88% 0%, 100% 12%, 100% 100%, 0% 100%)",
                      background: "linear-gradient(180deg, #8b6914, #d4a574, #8b6914)",
                      padding: "8px",
                      boxShadow: "inset 0 0 20px rgba(0,0,0,0.2)",
                    }}
                  >
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        clipPath: "polygon(0% 12%, 12% 0%, 30% 0%, 50% 0%, 50% 0%, 88% 0%, 100% 12%, 100% 100%, 0% 100%)",
                        background: "linear-gradient(45deg, #d4c5a8, #f5f2ed, #d4c5a8)",
                        position: "relative",
                      }}
                    >
                      {/* TODO: Replace placeholder image (bg_img) with a real photo of the store / showroom */}
                      <img
                        src={bg_img}
                        alt="TC Jewellers Showroom in Mansarovar, Jaipur"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Enhanced Decorative Corner Elements */}
                  <div className="absolute top-6 left-6 w-4 h-4 border-l-2 border-t-2 border-[#d4a574] transform rotate-0"></div>
                  <div className="absolute top-6 right-6 w-4 h-4 border-r-2 border-t-2 border-[#d4a574] transform rotate-0"></div>
                  <div className="absolute bottom-6 left-6 w-4 h-4 border-l-2 border-b-2 border-[#d4a574] transform rotate-0"></div>
                  <div className="absolute bottom-6 right-6 w-4 h-4 border-r-2 border-b-2 border-[#d4a574] transform rotate-0"></div>
                </div>

                {/* Enhanced Floating Jewellery Elements */}
                <div
                  className="hidden sm:flex absolute -top-6 -left-6 w-28 h-28 rounded-full items-center justify-center animate-float"
                  style={{
                    background: "radial-gradient(circle, #f4e4c1, #d4a574)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
                    animation: "float 6s ease-in-out infinite",
                  }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#8b6914] opacity-80 transform hover:scale-110 transition-transform duration-300"></div>
                </div>
                
                <div
                  className="hidden sm:flex absolute -bottom-8 -right-8 w-24 h-24 rounded-full items-center justify-center animate-float"
                  style={{
                    background: "radial-gradient(circle, #f4e4c1, #d4a574)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
                    animation: "float 6s ease-in-out infinite 2s",
                  }}
                >
                  <div 
                    className="w-8 h-8 transform hover:rotate-45 transition-transform duration-300"
                    style={{
                      clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                      backgroundColor: "#8b6914",
                      opacity: "0.8",
                    }}
                  ></div>
                </div>

                {/* Additional Small Floating Element */}
                <div
                  className="hidden sm:flex absolute top-1/2 -right-10 w-16 h-16 rounded-full items-center justify-center animate-float"
                  style={{
                    background: "radial-gradient(circle, #f4e4c1, #d4a574)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                    animation: "float 5s ease-in-out infinite 1s",
                  }}
                >
                  <div className="w-6 h-3 bg-[#8b6914] opacity-70 rounded-full"></div>
                </div>
              </div>

              {/* Right Side - Enhanced Testimonial Content */}
              <div className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-24">
                {/* Enhanced Section Label */}
                <div 
                  className="mb-8 transform hover:translate-x-2 transition-transform duration-300"
                  data-aos="fade-left"
                  data-aos-delay="200"
                >
                  <span
                    className="text-sm sm:text-base uppercase tracking-widest px-4 py-2 rounded-full"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#d4a574",
                      letterSpacing: "0.1em",
                      backgroundColor: "rgba(212, 165, 116, 0.1)",
                      border: "1px solid rgba(212, 165, 116, 0.3)",
                    }}
                  >
                    Customer Stories
                  </span>
                </div>

                {/* Enhanced Main Heading */}
                <h2
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 sm:mb-12 leading-tight transform hover:scale-105 transition-transform duration-500"
                  data-aos="fade-up"
                  data-aos-delay="400"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                    color: "#5a4a3a",
                    letterSpacing: "0.02em",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  What Our{" "}
                  <span
                    className="text-[#d4a574] relative inline-block"
                    style={{
                      background: "linear-gradient(45deg, #d4a574, #8b6914)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Customers Say
                  </span>
                </h2>

                {/* Enhanced Quote Section */}
                <div className="relative mb-8">
                  <div className="absolute -left-4 top-0">
                    <svg
                      width="50"
                      height="50"
                      viewBox="0 0 24 24"
                      fill="none"
                      style={{ color: "#d4a574", opacity: "0.8" }}
                      className="transform hover:scale-110 transition-transform duration-300"
                    >
                      <path
                        d="M10 11V16C10 17.1 9.1 18 8 18H7C5.9 18 5 17.1 5 16V15C5 13.9 5.9 13 7 13C5.9 13 5 12.1 5 11V6C5 4.9 5.9 4 7 4H8C9.1 4 10 4.9 10 6M19 11V16C19 17.1 18.1 18 17 18H16C14.9 18 14 17.1 14 16V15C14 13.9 14.9 13 16 13C14.9 13 14 12.1 14 11V6C14 4.9 14.9 4 16 4H17C18.1 4 19 4.9 19 6"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  
                  <p
                    className="text-xl sm:text-2xl md:text-3xl leading-relaxed mb-8 sm:mb-12 max-w-2xl pl-12 transform hover:translate-x-2 transition-transform duration-300"
                    data-aos="fade-up"
                    data-aos-delay="600"
                    style={{
                      fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                      color: "#5a4a3a",
                      lineHeight: "1.7",
                      letterSpacing: "0.01em",
                      fontStyle: "italic",
                    }}
                  >
                    "A delightful visit and such a wealth of jewelry available. They provided outstanding service and helped me select a simple yet elegant bracelet and ring that will help make my memories of India wonderful! You will enjoy your time spent at this business and find something perfect for you."
                  </p>
                </div>

                {/* Google Review Cards */}
                <div className="space-y-4 mb-8" data-aos="fade-up" data-aos-delay="600">
                  {[
                    {
                      name: "Anjali Sharma",
                      text: "Best jewellery showroom in Mansarovar! Bought my bridal gold set and EMOR diamond ring here. Transparent pricing, HUID hallmarked gold, and very polite staff.",
                    },
                    {
                      name: "Rohit Agarwal",
                      text: "Purchased MMTC-PAMP gold coins for Dhanteras. Authentic certified packaging and great customer service. Highly recommended for gold and silver in Jaipur.",
                    },
                    {
                      name: "Meenakshi Rathore",
                      text: "Loved their Rajputi jewellery and 925 sterling silver collection. Unique designs and trustworthy quality since 2018.",
                    },
                  ].map((review, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-white/80 border border-[#d4a574]/30 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-sm font-semibold uppercase tracking-wider"
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            color: "#8b6914",
                          }}
                        >
                          {review.name} • Google Review
                        </span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className="w-4 h-4"
                              style={{ color: "#d4a574" }}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <p
                        className="text-base italic"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          color: "#5a4a3a",
                        }}
                      >
                        "{review.text}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Read all reviews on Google */}
                {/* TODO: Add Google Business Profile reviews link */}
                <div className="text-center sm:text-left" data-aos="fade-up" data-aos-delay="800">
                  <a
                    href="#"
                    className="inline-block text-base sm:text-lg font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
                    style={{
                      fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                      color: "#8b6914",
                    }}
                  >
                    Read all reviews on Google
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Decorative Bottom Pattern */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "150px",
            background: "linear-gradient(to top, rgba(245,242,237,0.95) 0%, transparent 100%)",
          }}
        >
          <div
            className="w-full h-full opacity-20"
            style={{
              backgroundImage: `url(${pattern_img})`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "bottom center",
              backgroundSize: "auto 100%",
            }}
          ></div>
        </div>

        {/* Floating Animation */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
        `}</style>
      </section>

      {/* Section 8 - Visit Our Jewellery Showroom */}
      <section
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div data-aos="fade-right">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                letterSpacing: "0.03em",
              }}
            >
              Visit Our Jewellery Showroom in Mansarovar, Jaipur
            </h2>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
                lineHeight: "1.8",
              }}
            >
              Looking for trusted jewellers near you in south Jaipur? TC Jewellers is easy to reach from Mansarovar, Pratap Nagar, Sanganer, Vaishali Nagar , Jagatpura , Nirman Nagar, Gopal Pura , Shipra Path and VT Road.
            </p>
            <div
              className="space-y-3 text-sm sm:text-base md:text-lg mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                color: "#5a4a3a",
              }}
            >
              <p>
                <strong>Address:</strong> 31/07/04, Swarn Path, Mansarovar Sector 3, Mansarovar, Jaipur, Rajasthan 302020
              </p>
              <p>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a href="tel:+919251454677" className="underline hover:opacity-80">
                  +91 9251454677
                </a>
              </p>
              <p>
                <strong>Timings:</strong> 10:00 AM - 8:00 PM, 7 Days open
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/D6tDEqQEg3yiE2P56?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-3 rounded-full text-sm sm:text-base font-medium tracking-wider uppercase transition-all duration-300 border border-[#5a4a3a] bg-[#5a4a3a] text-white hover:bg-transparent hover:text-[#5a4a3a]"
              style={{
                fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              }}
            >
              Get Directions
            </a>
          </div>

          <div data-aos="fade-left" data-aos-delay="200">
            {/* TODO: Replace placeholder Google Map embed src with actual Google Maps embed URL */}
            <div className="w-full h-72 sm:h-80 md:h-96 rounded-xl overflow-hidden border border-[#d4a574]/40 shadow-lg bg-[#f5f2ed] flex items-center justify-center">
              <iframe
                title="TC Jewellers Mansarovar Jaipur Map"
                src="https://maps.app.goo.gl/D6tDEqQEg3yiE2P56?g_st=iw"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 - Frequently Asked Questions */}
      <section
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
        style={{ backgroundColor: "#f5f2ed" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10 sm:mb-12"
            data-aos="fade-up"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              color: "#5a4a3a",
              letterSpacing: "0.03em",
            }}
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-[#d4a574]/40 bg-white/80 overflow-hidden shadow-sm"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none"
                  >
                    <h3
                      className="text-lg sm:text-xl font-semibold pr-4"
                      style={{
                        fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                        color: "#5a4a3a",
                      }}
                    >
                      {faq.question}
                    </h3>
                    <span
                      className={`text-2xl font-light transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      style={{ color: "#8b6914" }}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="px-6 pb-5 text-sm sm:text-base leading-relaxed"
                        style={{
                          fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
                          color: "#5a4a3a",
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;