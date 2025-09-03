import React, { useEffect, useState } from "react";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";

const images = [hero1, hero2, hero3, hero4];

const HeroSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Slide ${i}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
          Timeless
          <span className="block italic text-[#F7E7CE]">Elegance</span>
        </h1>
        <p className="text-xl md:text-2xl text-white mb-8 font-light">
          Discover our curated collection of luxury jewelry and ethnic wear
        </p>
        <button className="bg-[#E8B4A0] text-white px-8 py-4 text-lg font-medium hover:bg-[#D4A086] transition-all duration-300 transform hover:scale-105 shadow-lg">
          Explore Collection
        </button>
      </div>

      {/* Left Arrow */}
      <button
        onClick={goToPrev}
        className="absolute left-5 top-1/2 transform -translate-y-1/2 text-white text-3xl bg-black/40 p-2 rounded-full hover:bg-black/60 transition"
      >
        ❮
      </button>

      {/* Right Arrow */}
      <button
        onClick={goToNext}
        className="absolute right-5 top-1/2 transform -translate-y-1/2 text-white text-3xl bg-black/40 p-2 rounded-full hover:bg-black/60 transition"
      >
        ❯
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === index ? "bg-white scale-110" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
