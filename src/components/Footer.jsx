import React from 'react'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-20 py-12 mt-10" id='footer'>
      {/* Top Section */}
      <div className="grid gap-10 md:grid-cols-3 items-start ml-10">
        {/* Logo + About */}
        <div>
          <img src={logo} alt="Tastyo Logo" className="w-32" />
          <p className="text-sm leading-relaxed mb-4">
            Delicious meals delivered fresh to your door. Experience the best local food near you with Tastyo.
          </p>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-orange-500 transition-colors">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Company</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 transition-colors cursor-pointer">Home</li>
            <li className="hover:text-orange-500 transition-colors cursor-pointer">About Us</li>
            <li className="hover:text-orange-500 transition-colors cursor-pointer">Delivery</li>
            <li className="hover:text-orange-500 transition-colors cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Get In Touch</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-phone text-orange-500"></i>
              <span>+1-212-456-789</span>
            </li>
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-envelope text-orange-500"></i>
              <span>contact@tastyo.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 my-8" />

      {/* Bottom Text */}
      <p className="text-center text-sm text-gray-500">
        Copyright © 2025 <span className="text-orange-500 font-semibold">Tastyo.com</span> — All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer
