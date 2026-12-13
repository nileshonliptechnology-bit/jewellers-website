import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import colors from "../../utils/colors";

import Polki6 from "../../assets/collectionimages/Polki/polki6.webp";
import Polki1 from "../../assets/collectionimages/Polki/polki1.webp";
import Polki2 from "../../assets/collectionimages/Polki/polki2.webp";
import Polki3 from "../../assets/collectionimages/Polki/polki3.webp";
import Polki4 from "../../assets/collectionimages/Polki/polki4.webp";
import Polki5 from "../../assets/collectionimages/Polki/polki5.webp";
import Polki7 from "../../assets/collectionimages/Polki/polki7.webp";


// --- Hero Component ---
const Hero = () => (
  <div className="relative w-full h-[70vh] md:h-[90vh] bg-gray-200">
    {/* Hero Image */}
    <img
      src={Polki6}
      alt="Polki Jewelry Hero"
      className="w-full h-full object-cover"
    />
    {/* Overlay */}
    <div className="absolute inset-0 flex flex-col items-left  justify-center text-left text-white mt-20 p-10">
      <h1
        className="font-serif text-6xl md:text-8xl lg:text-9xl drop-shadow-md"
        style={{ fontFamily: "'Amiri', serif" }}
      >
        POLKI
      </h1>
      <p
        className="font-sans text-lg md:text-xl mt-2 tracking-wide"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        Heritage Crafted in Every Stone
      </p>
    </div>
  </div>
);

// --- TextBlock Component ---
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

// --- Main App Component ---
const PolkiJewelry = () => {
  const galleryOneImages = [Polki1, Polki2, Polki3, Polki1,  Polki2];

  const galleryTwoImages = [
    Polki4, Polki5,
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
      style={{ backgroundColor: colors.primary }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500&display=swap');
        `}
      </style>

      <main>
        {/* Hero */}
        <Hero />

        {/* Section 1 */}
        <TextBlock title="Eternal Heritage">
          A tribute to the royal craftsmanship of India, Polki jewelry embodies
          a timeless charm that transcends generations. Each piece is crafted
          using uncut diamonds set in pure gold — capturing the essence of regal
          beauty.
        </TextBlock>

        {/* ✅ Gallery 1 SLIDER */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Slider {...sliderSettings}>
            {galleryOneImages.map((src, index) => (
              <div key={index} className="px-2 md:px-4">
                <div className="h-[500px]">
                  <img
                    src={src}
                    alt={`Polki Gallery 1 - Image ${index + 1}`}
                    className="w-full h-full object-cover rounded-md shadow-md"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Section 2 */}
        <TextBlock title="Uncut Brilliance">
          The essence of Polki lies in its raw form — uncut diamonds reflecting
          light in a natural, unmatched way. Each jewel tells a story of
          craftsmanship passed down through centuries, creating an heirloom
          meant to endure.
        </TextBlock>

        {/* Video Section */}
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <div
            className="relative w-full rounded-lg overflow-hidden shadow-xl"
            style={{ paddingTop: "56.25%" }}
          >
            <iframe
             src="https://www.youtube.com/embed/ZS1zQpC57MU"
              title="Polki Jewelry Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* Section 3 */}
        <TextBlock title="Luxury Beyond Time">
          Each Polki creation is a masterpiece — the perfect union of tradition
          and luxury. With every curve and contour, it speaks of ancient
          artistry and modern elegance. Crafted for those who appreciate the
          rare, the pure, and the timeless.
        </TextBlock>

        {/* Gallery 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 md:px-8 max-w-7xl mx-auto">
          {galleryTwoImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-md shadow-md">
              <img
                src={src}
                alt={`Polki Gallery 2 - Image ${index + 1}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>

        {/* Footer Image */}
        <div className="w-full mt-16 md:mt-24">
          <img
            src={Polki7}
            alt="Polki Jewelry Footer"
            className="w-full h-auto object-cover"
          />
        </div>
      </main>
    </div>
  );
};

export default PolkiJewelry;
