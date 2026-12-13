import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import colors from "../../utils/colors"; // Assuming you have this file
import heroImage from "../../assets/collectionimages/Jewelry/jewellery-hero.webp";
import Model1 from "../../assets/collectionimages/Jewelry/model1.webp";
import Model2 from "../../assets/collectionimages/Jewelry/model2.webp";
import Model3 from "../../assets/collectionimages/Jewelry/model3.webp";
import Gleaming from "../../assets/collectionimages/Jewelry/gleaming.webp";
import Model20 from "../../assets/collectionimages/Jewelry/model20.webp"
import Istockphoto from "../../assets/collectionimages/Jewelry/istockphoto.webp"


// ... (Hero and TextBlock components remain the same) ...
const Hero = () => (
    <div className="relative w-full h-[70vh] md:h-[90vh] bg-gray-200">
      <img
        src={heroImage}
        alt="Hero"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-start justify-center text-left text-white p-10">
        <h1
          className="font-serif text-6xl md:text-8xl lg:text-9xl drop-shadow-md"
          style={{ fontFamily: "'Amiri', serif" }}
        >
          RAJKOD
        </h1>
        <p
          className="font-sans text-lg md:text-xl mt-2 tracking-wide"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Jewelry, That Creates History
        </p>
      </div>
    </div>
  );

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

// ✅ Main Component
const JewelryCollection = () => {
  const galleryOneImages = [Model1, Model2, Model3, Model1, Model2, Model3];
  const galleryTwoImages = [
      Gleaming,
      Model20,
    ];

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
      {/* ... (style and main tags) ... */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500&display=swap');
        `}
      </style>

      <main>
        {/* ... (Hero and TextBlock sections) ... */}
        <Hero />
        <TextBlock title="Ek Jod">
          A celebration of ancestral art and craftsmanship, honoring timeless stories with modern designs.
          Our jewelry is a bridge between eras, blending the rich legacy of traditional Indian adornment
          and the refined aesthetics of today.
        </TextBlock>


        {/* 3️⃣ ✅ UPDATED Image Slider Section */}
        <div className="max-w-7xl  mx-auto px-6 py-10 text-center">
          
          <Slider {...sliderSettings}>
            {galleryOneImages.map((src, index) => (
              <div key={index} className="px-2 md:px-3">
                {/* This wrapper div controls the height */}
                <div className="h-150">
                  <img
                    src={src}
                    alt={`Gallery Slide ${index + 1}`}
                    className="w-full h-full object-cover" // h-full makes it fill the parent
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
        
        {/* ... (Rest of the components: TextBlock, Video, Gallery, Footer) ... */}
        <TextBlock title="Timeless Elegance">
          A form inspired by heritage. A function defined by modernity.
          Our designs are a blend of sandstone centerpieces with Art and Aesthetics that sit beautifully
          in your home, creating shapes that please the soul.
        </TextBlock>

        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <div
            className="relative w-full rounded-lg overflow-hidden shadow-xl"
            style={{ paddingTop: "56.25%" }}
          >
            <iframe
      src="https://www.youtube.com/embed/ZS1zQpC57MU"
      title="Jewelry Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      className="absolute top-0 left-0 w-full h-full"
    ></iframe>
          </div>
        </div>

        <TextBlock title="Exceptional Gemstones">
          We bring you the finest. Each piece is handcrafted with the rarest gems,
          of exquisite color, cut, and clarity. Sourced ethically and set with precision,
          our gemstones reflect a commitment to quality and the raw beauty of the earth.
        </TextBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 md:px-8 max-w-7xl mx-auto">
          {galleryTwoImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-md shadow-md">
              <img
                src={src}
                alt={`Gallery 2 - Image ${index + 1}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>

        <div className="w-full mt-16 md:mt-24">
          <img
            src={Istockphoto}
            alt="Footer"
            className="w-full h-auto object-cover"
          />
        </div>

      </main>
    </div>
  );
};

export default JewelryCollection;