import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import colors from '../../utils/colors';

import Silver1 from "../../assets/collectionimages/Sliver/Silver1.webp"
import Silver2 from "../../assets/collectionimages/Sliver/Silver2.webp"
import Silver3 from "../../assets/collectionimages/Sliver/Sliver3.webp"
import Silver4 from "../../assets/collectionimages/Sliver/Silver4.webp"
import Silver5 from "../../assets/collectionimages/Sliver/Silver5.webp";
import Silver6 from "../../assets/collectionimages/Sliver/Silver6.webp";
import Silver7 from "../../assets/collectionimages/Sliver/Silver7.webp"


// --- Hero Component ---
const Hero = () => (
  <div className="relative w-full h-[70vh] md:h-[90vh] bg-gray-200">
    <img
      src={Silver7}
      alt="Hero"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 flex flex-col items-left  justify-center text-left text-white p-10 mt-20">
      <h1
        className="font-serif text-6xl md:text-8xl lg:text-9xl drop-shadow-md"
        style={{ fontFamily: "'Amiri', serif" }}
      >
        SILVER
      </h1>
      <p
        className="font-sans text-lg md:text-xl mt-2 tracking-wide"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Elegance in Every Shine
      </p>
    </div>
  </div>
);

// --- Reusable Text Block Component ---
const TextBlock = ({ title, children }) => (
  <div className="w-full max-w-3xl mx-auto px-6 py-16 md:py-20 text-center">
    <h2
      className="font-serif text-4xl md:text-5xl mb-4"
      style={{ fontFamily: "'Amiri', serif", color: colors.secondary }}
    >
      {title}
    </h2>
    <p
      className="font-sans text-base md:text-lg leading-relaxed"
      style={{ fontFamily: "'Inter', sans-serif", color: colors.subtext }}
    >
      {children}
    </p>
  </div>
);

// --- Main Component ---
const SilverJewelry = () => {
  const galleryOneImages = [
   Silver2,
   Silver3,
   Silver4,
   Silver2,
   Silver4,
  ];

  const galleryTwoImages = [
    Silver5,
    Silver6,
  ];

  // ✅ Slider Settings
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div
      className="min-h-screen antialiased"
      style={{ backgroundColor: colors.lightBackground }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500&display=swap');
        `}
      </style>

      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. "Timeless Silver" Section */}
        <TextBlock title="Timeless Silver">
          Our silver jewelry embodies understated elegance and modern grace. 
          Crafted with precision, each piece reflects the cool, serene beauty of silver.
        </TextBlock>

        {/* 3. ✅ Gallery 1 SLIDER */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Slider {...sliderSettings}>
                {galleryOneImages.map((src, index) => (
                    <div key={index} className="px-2 md:px-4">
                        {/* Wrapper for consistent height */}
                        <div className="h-[500px]">
                            <img
                                src={src}
                                alt={`Silver Gallery 1 - Image ${index + 1}`}
                                className="w-full h-full object-cover rounded-md shadow-md"
                            />
                        </div>
                    </div>
                ))}
            </Slider>
        </div>

        {/* 4. "Crafted to Last" Section */}
        <TextBlock title="Crafted to Last">
          Silver is timeless. Each design in our collection is carefully sculpted 
          to offer both modern style and enduring elegance.
        </TextBlock>

        {/* 5. Video Section */}
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <div
            className="relative w-full rounded-lg overflow-hidden shadow-xl"
            style={{ paddingTop: '56.25%' }}
          >
            <iframe
              src="https://www.youtube.com/embed/ZS1zQpC57MU"
              title="Silver Jewelry Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* 6. "Elegance in Silver" Section */}
        <TextBlock title="Elegance in Silver">
          Every curve, every polish, every detail is designed to enhance silver’s natural allure. 
          Our artisans bring modern artistry to a material revered for centuries.
        </TextBlock>

        {/* 7. Gallery 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 md:px-8 max-w-7xl mx-auto">
          {galleryTwoImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-md shadow-md">
              <img
                src={src}
                alt={`Silver Gallery 2 - Image ${index + 1}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>

        {/* 8. Footer Image */}
        <div className="w-full mt-16 md:mt-24">
          <img
            src={Silver1}
            alt="Footer"
            className="w-full h-auto object-cover"
          />
        </div>
      </main>
    </div>
  );
};

export default SilverJewelry;

