import React from 'react';
import abtImg from '../assests/images/about1.png';

export const About = () => {
    return (
        <section className="flex flex-col px-6 md:flex-row  py-10 bg-secondary" id='about'>
            <div className=" w-full md:w-1/2 mb-2">
                <img src={abtImg} alt="About" className="w-full" />
            </div>
            <div className=" w-full md:w-1/2 flex justify-center">
                <div className="flex flex-col justify-center max-w-md">
                    <h1 className="text-black font-bold text-4xl border-b-4 border-[#BF587A] w-[170px] mb-2">
                        About Me
                    </h1>
                  <p className="text-gray-800 text-lg text-justify">
  Hello! I'm <strong>Yogesh</strong>, a full-stack developer from <strong>Andipatty, Theni District</strong>. I completed my B.Sc. in Information Technology from <strong>VHNSN College, Virudhunagar</strong> in 2023 with <strong>75%</strong>.
</p>
<p className="text-gray-800 text-lg text-justify">
  I have <strong>11 months of PHP development experience</strong> and a <strong>4-month internship in frontend development</strong>. I'm eager to grow as a <strong>Full-Stack Developer</strong> and take on new challenges.
</p>
<p className="text-gray-800 text-lg text-justify">
  I come from a family of four. My father is an acting driver, my mother is a homemaker, and my sister is pursuing her degree.
</p>
<p className="text-gray-800 text-lg text-justify">
  I'm known for being <strong>punctual</strong>, <strong>hardworking</strong>, and <strong>easygoing</strong>, though I do tend to be a bit emotional at times.
</p>


                </div>
            </div>
        </section>
    );
};
