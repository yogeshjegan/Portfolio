import React from 'react';
import resumeImg from '../assests/images/resume2.avif';

export const Marque = () => {
    return (
        <div className=" px-2 py-1 mt-12 bg-secondary flex flex-row justify-center">
           <marquee behavior="scroll" direction="left" scrollamount="5" className="p-2">
        👋 Welcome to my Portfolio! Check out my latest <span className='text-brandPink'><a href='#project'>projects !</a></span>
      </marquee>
        </div>
    );
};
