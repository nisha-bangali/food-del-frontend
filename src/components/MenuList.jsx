import React from "react";
import { menu_list } from "../assets/assets.js";

const MenuList = ({ category, setCategory }) => {
  return (
    <div className="mt-10 px-4 sm:px-6 " id="menu">
      {/* Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Explore our Menu
        </h2>
        <p className="text-gray-700 text-sm sm:text-base max-w-xl mx-auto">
          Discover a variety of delicious dishes crafted by our expert chefs,
          all available for delivery.
        </p>
      </div>

      {/* Horizontal Scroll Menu */}
      <div className="flex gap-5 overflow-x-auto overflow-y-hidden no-scrollbar py-4">
        {menu_list.map((item) => (
          <div
            key={item.name}
            onClick={() =>
              setCategory((prev) => (prev === item.name ? "All" : item.name))
            }
            className={`shrink-0 p-3 sm:p-4 flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
              category === item.name ? "scale-105" : ""
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className={`w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-full shadow-md ${
                category === item.name ? "ring-4 ring-amber-500" : ""
              }`}
            />
            <h3 className="font-semibold text-sm sm:text-base mt-2 text-center whitespace-nowrap">
              {item.name}
            </h3>
          </div>
        ))}
      </div>

      <hr className="my-6 h-0.5 border-none bg-gray-300" />
    </div>
  );
};

export default MenuList;
