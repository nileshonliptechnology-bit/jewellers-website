import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import colors from "../../utils/colors";
import Diamond4 from "../../assets/collectionimages/Diamond/Diamond4.webp";
import Diamond1 from "../../assets/collectionimages/Diamond/Diamond1.webp";
import Diamond2 from "../../assets/collectionimages/Diamond/Diamond2.webp";
import Diamond3 from "../../assets/collectionimages/Diamond/Diamond3.webp";
import Diamond5 from "../../assets/collectionimages/Diamond/Diamond5.webp";
import Diamond6 from "../../assets/collectionimages/Diamond/Diamond6.webp";
import Diamond7 from "../../assets/collectionimages/Diamond/Diamond7.webp";

// Mock colors object for standalone functionality
// const colors = {
//   lightBackground: "#FBF9F6",
//   secondary: "#4a2e1f",
//   subtext: "#6B5E53",
// };

// --- Hero Component ---
const Hero = () => (
  <div className="relative w-full h-[70vh] md:h-[90vh] bg-gray-200">
    {/* Hero Image */}
    <img
      src={Diamond4}
      alt="Diamond Jewelry Hero"
      className="w-full h-full object-cover"
    />
    {/* Overlay */}
    <div className="absolute inset-0 flex flex-col items-left  justify-center text-left text-white p-10 mt-20">
      <h1
        className="font-serif text-6xl md:text-8xl lg:text-9xl drop-shadow-md"
        style={{ fontFamily: "'Amiri', serif" }}
      >
        DIAMOND
      </h1>
      <p
        className="font-sans text-lg md:text-xl mt-2 tracking-wide"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Where Brilliance Meets Eternity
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
const DiamondJewelry = () => {
  // Gallery 1: Diamond Rings / Earrings
  const galleryOneImages = [Diamond1, Diamond2, Diamond3, Diamond1, Diamond2];

  // Gallery 2: Diamond Sets
  const galleryTwoImages = [
    Diamond5,
    Diamond6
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

        {/* 2. The Spark of Perfection */}
        <TextBlock title="The Spark of Perfection">
          A diamond’s beauty lies in its brilliance — a reflection of timeless
          love, strength, and purity. Our diamond jewelry captures that eternal
          light, turning every sparkle into an unforgettable story.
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
                    alt={`Diamond Gallery 1 - Image ${index + 1}`}
                    className="w-full h-full object-cover rounded-md shadow-md"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* 4. Crafted to Shine */}
        <TextBlock title="Crafted to Shine">
          Every diamond piece is masterfully designed to enhance its natural
          radiance. From minimalist designs to extravagant masterpieces, our
          craftsmanship ensures every creation glows with grace and precision.
        </TextBlock>

        {/* 5. Video Section */}
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <div
            className="relative w-full rounded-lg overflow-hidden shadow-xl"
            style={{ paddingTop: "56.25%" }}
          >
            <iframe
              src="https://www.youtube.com/embed/ZS1zQpC57MU"// Example diamond jewelry video
              title="Diamond Jewelry Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* 6. Forever Brilliant */}
        <TextBlock title="Forever Brilliant">
          Diamonds are forever — and so is their allure. Every piece in our
          diamond collection embodies purity, rarity, and the unyielding sparkle
          that defines true luxury.
        </TextBlock>

        {/* 7. Gallery 2: 2 Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 md:px-8 max-w-7xl mx-auto">
          {galleryTwoImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-md shadow-md">
              <img
                src={src}
                alt={`Diamond Gallery 2 - Image ${index + 1}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>

        {/* 8. Footer Image */}
        <div className="w-full mt-16 md:mt-24">
          <img
            src={Diamond7}
            alt="Diamond Jewelry Footer"
            className="w-full h-auto object-cover"
          />
        </div>
      </main>
    </div>
  );
};

export default DiamondJewelry;
