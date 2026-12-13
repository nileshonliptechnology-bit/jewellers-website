import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

import img1 from "../assets/images1.webp"
import img2 from "../assets/images2.webp"
import img3 from "../assets/images3.webp"
import img4 from "../assets/images4.webp"
import img5 from "../assets/images5.webp"
import img6 from "../assets/images6.webp"
import bg_video from "../assets/bg-12.mp4"

const Export = () => {
  const [activeSection, setActiveSection] = useState('hero');

  // Refs for sections
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const associationsRef = useRef(null);
  const craftsmanshipRef = useRef(null);
  const sustainabilityRef = useRef(null);
  const exportProcessRef = useRef(null);
  const qualityRef = useRef(null);

  // Use InView for animations
  const heroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const aboutInView = useInView(aboutRef, { once: true, margin: "-50px" });
  const servicesInView = useInView(servicesRef, { once: true, margin: "-50px" });
  const associationsInView = useInView(associationsRef, { once: true, margin: "-50px" });
  const craftsmanshipInView = useInView(craftsmanshipRef, { once: true, margin: "-50px" });
  const sustainabilityInView = useInView(sustainabilityRef, { once: true, margin: "-50px" });
  const exportProcessInView = useInView(exportProcessRef, { once: true, margin: "-50px" });
  const qualityInView = useInView(qualityRef, { once: true, margin: "-50px" });

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Section observer
  useEffect(() => {
    const sections = [
      { id: 'hero', ref: heroRef },
      { id: 'about', ref: aboutRef },
      { id: 'services', ref: servicesRef },
      { id: 'craftsmanship', ref: craftsmanshipRef },
      { id: 'sustainability', ref: sustainabilityRef },
      { id: 'exportProcess', ref: exportProcessRef },
      { id: 'quality', ref: qualityRef },
      { id: 'associations', ref: associationsRef }
    ];

    const observers = sections.map(({ id, ref }) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.5, rootMargin: '-20% 0px -20% 0px' }
      );
    });

    sections.forEach(({ ref }, index) => {
      if (ref.current) {
        observers[index].observe(ref.current);
      }
    });

    return () => {
      observers.forEach((observer, index) => {
        if (sections[index].ref.current) {
          observer.unobserve(sections[index].ref.current);
        }
      });
    };
  }, []);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const floatAnimation = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Enhanced Video */}
      <motion.section
        ref={heroRef}
        id="hero"
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ scale }}
      >
        {/* Background Video with Enhanced Overlay */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={bg_video} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-purple-900/20 to-amber-900/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        {/* Floating Diamond Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-300 rounded-full opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
          >
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium tracking-widest">Global Ornaments Export Since 2018
</span>
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight"
          >
            <span className="block font-light bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
              Global
            </span>
            <span className="block font-semibold bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              Excellence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl font-light mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            Premium Diamond Export to{' '}
            <span className="text-amber-300 font-medium">30+ Countries</span> Worldwide
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="group relative px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25 overflow-hidden">
              <span className="relative z-10">Request Export Catalog</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button className="group px-8 py-4 border-2 border-white/30 hover:border-amber-400 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm hover:bg-amber-400/10">
              <span className="flex items-center gap-2">
                Contact Export Team
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </motion.svg>
              </span>
            </button>
          </motion.div>

          {/* Export Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto"
          >
            {[
              { number: '50+', label: 'Years Export' },
              { number: '30+', label: 'Countries' },
              { number: '1M+', label: 'Diamonds' },
              { number: '99.7%', label: 'Satisfaction' }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-300 mb-1">{stat.number}</div>
                <div className="text-xs text-gray-300 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-white/70 text-sm">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Export Process Section - NEW */}
      <motion.section
        ref={exportProcessRef}
        id="exportProcess"
        className="py-20 md:py-28 bg-gradient-to-br from-gray-50 to-white"
        initial="initial"
        animate={exportProcessInView ? "animate" : "initial"}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">Global Export Process</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Seamless international diamond export with complete documentation and compliance
            </p>
          </motion.div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="grid md:grid-cols-5 gap-8 items-start">
              {[
                {
                  step: "01",
                  title: "Quality Assessment",
                  description: "Comprehensive grading and certification",
                  icon: "🔍"
                },
                {
                  step: "02",
                  title: "Documentation",
                  description: "Export licenses and Kimberley Process",
                  icon: "📋"
                },
                {
                  step: "03",
                  title: "Secure Packaging",
                  description: "Tamper-proof international shipping",
                  icon: "📦"
                },
                {
                  step: "04",
                  title: "Global Logistics",
                  description: "Tracked shipping with insurance",
                  icon: "✈️"
                },
                {
                  step: "05",
                  title: "Customs Clearance",
                  description: "End-to-end customs support",
                  icon: "🛃"
                }
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  variants={fadeInUp}
                  className="text-center group relative"
                >
                  {/* Connecting Line */}
                  {index < 4 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-amber-200/50 -z-10"></div>
                  )}
                  
                  <div className="relative mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-amber-500/25 transition-all duration-300"
                    >
                      <span className="text-2xl">{step.icon}</span>
                    </motion.div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Quality Standards Section - NEW */}
      <motion.section
        ref={qualityRef}
        id="quality"
        className="py-20 md:py-28 bg-white"
        initial="initial"
        animate={qualityInView ? "animate" : "initial"}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">International Quality Standards</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meeting global diamond quality and certification requirements
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: "4Cs Grading", value: "100%", color: "from-green-400 to-green-600" },
                  { name: "GIA Certified", value: "98%", color: "from-blue-400 to-blue-600" },
                  { name: "HRD Certified", value: "95%", color: "from-purple-400 to-purple-600" },
                  { name: "IGI Certified", value: "97%", color: "from-amber-400 to-amber-600" }
                ].map((standard, index) => (
                  <motion.div
                    key={standard.name}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-lg border border-gray-100"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${standard.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <span className="text-white font-bold text-lg">{standard.value}</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2">{standard.name}</h3>
                    <p className="text-gray-600 text-sm">Compliance Rate</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-light text-gray-800 mb-6">Global Compliance</h3>
              {[
                "Kimberley Process Certified",
                "World Diamond Council Member",
                "Responsible Jewellery Council",
                "ISO 9001:2015 Certified",
                "Anti-Money Laundering Compliant",
                "Conflict-Free Guarantee"
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={qualityInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        ref={aboutRef}
        id="about"
        className="py-20 md:py-28 bg-gray-50"
        initial="initial"
        animate={aboutInView ? "animate" : "initial"}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">Our Export Legacy</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted global diamond export partner for over five decades
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div variants={fadeInUp} className="lg:w-1/2">
              <div className="relative group">
                <motion.img
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Diamond Export"
                  className="w-full rounded-2xl shadow-2xl transform group-hover:scale-105 transition duration-700"
                  whileHover={{ scale: 1.02 }}
                />
                <div className="absolute inset-0 bg-amber-500/10 rounded-2xl group-hover:opacity-0 transition duration-700"></div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:w-1/2">
              <h3 className="text-3xl md:text-4xl font-light text-gray-800 mb-6">Global Reach, Local Trust</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Since 1972, we've been exporting the finest diamonds to clients across 30+ countries. 
                Our commitment to quality, ethical sourcing, and reliable delivery has made us a preferred 
                partner for jewelers and distributors worldwide.
              </p>
              <div className="space-y-4 mb-8">
                {['Global Logistics Network', 'Multi-Lingual Support', '24/7 Order Tracking', 'Customs Expertise'].map((item, index) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
              <button className="px-8 py-3 bg-amber-500 text-white rounded-full font-medium hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25">
                Download Export Brochure
              </button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Enhanced Craftsmanship Section */}
      <motion.section
        ref={craftsmanshipRef}
        id="craftsmanship"
        className="py-20 md:py-28 bg-white"
        initial="initial"
        animate={craftsmanshipInView ? "animate" : "initial"}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">Export-Grade Craftsmanship</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Precision engineering meeting international export standards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Laser Cutting",
                description: "Precision laser technology for perfect proportions",
                icon: "⚡"
              },
              {
                step: "02",
                title: "Automated Polishing",
                description: "Consistent finish meeting global standards",
                icon: "💎"
              },
              {
                step: "03",
                title: "Quality Control",
                description: "Multi-stage inspection process",
                icon: "🔬"
              },
              {
                step: "04",
                title: "Export Packaging",
                description: "Secure international shipping preparation",
                icon: "📊"
              }
            ].map((stage, index) => (
              <motion.div
                key={stage.step}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="text-center group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white hover:from-amber-50/50 hover:to-white transition-all duration-500 border border-gray-100 hover:border-amber-200/50 shadow-lg hover:shadow-xl"
              >
                <motion.div
                  className="text-4xl mb-4 transform group-hover:scale-110 transition duration-500"
                  animate={craftsmanshipInView ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ delay: index * 0.2, duration: 2 }}
                >
                  {stage.icon}
                </motion.div>
                <div className="text-amber-500 text-sm font-bold mb-2">{stage.step}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{stage.title}</h3>
                <p className="text-gray-600 leading-relaxed">{stage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Enhanced Associations Section */}
      <motion.section
        ref={associationsRef}
        id="associations"
        className="py-20 md:py-28 bg-gradient-to-br from-gray-50 via-white to-amber-50/20"
        initial="initial"
        animate={associationsInView ? "animate" : "initial"}
        variants={staggerChildren}
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
              <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">Global Certifications</span>
              <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6">
              International <span className="font-semibold text-gray-800">Certifications</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Recognized and certified by global diamond authorities and export bodies
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
          >
            {[
              { src: img1, alt: "SIGHTHOLDER - The Revenue Officer", name: "Sightholder" },
              { src: img2, alt: "ORAWARGO COMPANY", name: "Orawargo" },
              { src: img3, alt: "FOREVERMARK DIAMONDS", name: "Forevermark" },
              { src: img4, alt: "RAJERA DIAMONDS", name: "Rajera" },
              { src: img5, alt: "RESPONSIBLE JEWELLERY COUNCIL", name: "RJC Certified" },
              { src: img6, alt: "LAXMI DIAMOND - SINCE 1972", name: "Laxmi Diamond" }
            ].map((association, index) => (
              <motion.div
                key={association.name}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center group"
              >
                <div className="relative w-full aspect-square max-w-32 md:max-w-40 mx-auto mb-4">
                  <motion.div
                    whileHover={{ rotateY: 180 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-500 border border-gray-100 group-hover:border-amber-200/50"
                  >
                    <img
                      src={association.src}
                      alt={association.alt}
                      className="w-full h-full object-contain p-4 md:p-5 rounded-2xl"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
                <p className="text-sm font-medium text-gray-700 text-center bg-white/80 backdrop-blur-sm rounded-full px-3 py-1">
                  {association.name}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Export CTA */}
          <motion.div
            variants={fadeInUp}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-light mb-4">Ready to Start Exporting?</h3>
              <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
                Join hundreds of international clients who trust us for their diamond supply chain
              </p>
              <button className="px-8 py-4 bg-white text-amber-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Request Export Quote
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Export;