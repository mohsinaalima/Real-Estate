import React, { useState } from "react";
import { projectsData } from "../../public/images/assets";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === projectsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden'
      id='Projects'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Projects{" "}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          Completed
        </span>
      </h1>

      <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto'>
        Crafting Space, Building Legacies – Explore Our Portfolio
      </p>

      {/* Buttons */}
      <div className='flex justify-end items-center mb-8'>
        <button
          onClick={prevSlide}
          className='p-3 bg-gray-200 rounded mr-2'
          aria-label='Previous Projects'
        >
          <img src='/images/left_arrow.svg' alt='Previous projects arrow' />
        </button>
        <button
          onClick={nextSlide}
          className='p-3 bg-gray-200 rounded mr-2'
          aria-label='Next Projects'
        >
          <img src='/images/right_arrow.svg' alt='Next projects arrow' />
        </button>
      </div>

      {/* Projects Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {projectsData
          .slice(currentIndex, currentIndex + 4) // desktop pe ek row me 4
          .map((project, index) => (
            <div
              key={index}
              className='shadow-lg rounded-lg overflow-hidden hover:scale-105 transition'
            >
              <img
                src={project.image}
                alt={project.title}
                className='w-full h-56 object-cover rounded-t-lg'
              />
              <div className='p-4'>
                <h3 className='text-lg font-semibold'>{project.title}</h3>
                <p className='text-sm text-gray-500'>{project.location}</p>
                <p className='text-blue-600 font-medium mt-2'>
                  {project.price}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Projects;
