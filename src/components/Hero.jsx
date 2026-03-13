
import React from "react";

const Hero = () => {
  return (
    <div
      id="hero-section"
      className="bg-cover bg-center h-[80vh] w-full flex items-center justify-center md:justify-start"
    >
      <div className="w-[90%] md:w-[60%] p-6 md:p-10 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-snug">
          Delicious Food Delivered To You
        </h1>
        <p className="py-4 md:py-6 text-white text-sm sm:text-base md:text-lg max-w-xl mx-auto md:mx-0">
          Experience the best food delivery service with a wide variety of cuisines at your fingertips. 
          Fast, fresh, and right to your door.
        </p>
        <button className="border-none px-6 py-3 rounded-3xl bg-amber-500 text-white font-medium mt-2 hover:bg-amber-600 transform transition-transform duration-300 hover:scale-105">
          Order Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
