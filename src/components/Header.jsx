import React from "react";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <div
      className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden'
      style={{ backgroundImage: "url('/header_img.png')" }}
      id='header'
    >
      <Navbar />
      <div className='text-white px-6 md:px-20 lg:px-32'>
        <h2 className='text-4xl font-bold mb-4'>
          Explore homes that fit your dreams
        </h2>
        <div className='space-x-6 mt-16'>
          <a href='#Projects' className='border border-white px-8 py-3 rounded'>
            Projects
          </a>
          <a href='Contact' className='bg-blue-500 px-8 py-3 rounded'>
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
