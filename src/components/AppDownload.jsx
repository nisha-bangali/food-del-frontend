import React from 'react'
import appStore from '../assets/appstore.svg'
import playStore from '../assets/playstore.png'

const AppDownload = () => {
  return (
    <div className="bg-gray-50 py-16 px-6 md:px-20 text-center rounded-3xl mt-10" id='mobile'>
      <p className="text-2xl md:text-5xl font-semibold text-gray-800 mb-6 leading-snug">
        For Better Experience Download <br className="hidden md:block" />
        <span className="text-orange-500">Tastyo App</span>
      </p>

      <div className="flex justify-center gap-4 flex-wrap">
        <img
          src={playStore}
          // src='https://download.logo.wine/logo/Google_Play/Google_Play-Logo.wine.png'
          alt="Play Store"
          className="w-36 md:w-44 cursor-pointer hover:scale-105 transition-transform drop-shadow-sm"
        />
        <img
          src={appStore}
          // src='https://w7.pngwing.com/pngs/936/548/png-transparent-app-store-logo-app-store-apple-google-play-apple.png'
          alt="App Store"
          className="w-40 md:w-46 cursor-pointer hover:scale-105 transition-transform drop-shadow-sm"
        />
      </div>
    </div>
  )
}

export default AppDownload
