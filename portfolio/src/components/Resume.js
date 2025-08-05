import React from 'react';
import resumeImg from '../assests/images/resume2.avif';
import { ArrowRightIcon } from '@heroicons/react/24/solid';

export const Resume = () => {
  return (
    <section className="flex flex-col md:flex-row px-5 py-10 bg-secondary" id="resume">
      {/* Desktop Resume Image */}
      <div className="w-full md:w-1/2 hidden md:flex justify-center">
        <img src={resumeImg} alt="Resume" className="w-[300px]" />
      </div>

      {/* Text and Button */}
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="flex flex-col justify-center items-start">
          <h1 className="text-black font-bold text-4xl border-b-4 border-[#BF587A] w-[140px] mb-4">
            Resume
          </h1>

          {/* Mobile Resume Image */}
          <div className="w-full mb-6 flex justify-center md:hidden">
            <img src={resumeImg} alt="Resume" className="w-[300px]" />
          </div>

          <p className="text-gray-800 text-lg pb-5">
            You can view or download my resume below.
          </p>

          <a
            href="https://drive.google.com/file/d/1vg6h0V6vZ_pMGvBjbLZETwF7KsAKBbJG/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-[#BF587A] text-white px-4 py-2 rounded-md hover:bg-pink-700 transition"
          >
            <span className="mr-2">View</span>
            <ArrowRightIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
