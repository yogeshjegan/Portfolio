import React from 'react';
import heroImg from '../assests/images/yogi.jpg';
import { FaLinkedin, FaInstagramSquare, FaGithub } from 'react-icons/fa';
import { SiIndeed } from 'react-icons/si';

export const Hero = () => {
  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/yogeshjegan',
      icon: <FaLinkedin size={30} />,
      label: 'LinkedIn',
    },
    {
      href: 'https://www.instagram.com/mr_yogie._official?igsh=czcydzhlZjJsZzQ3',
      icon: <FaInstagramSquare size={30} />,
      label: 'Instagram',
    },
    {
      href: 'https://github.com/yogeshjegan',
      icon: <FaGithub size={30} />,
      label: 'GitHub',
    },
    {
      href: 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage',
      icon: <SiIndeed size={30} />,
      label: 'Indeed',
    },
  ];

  return (
    <section className="flex flex-col md:flex-row items-center justify-center px-5 py-10 md:py-32 bg-primary" id="hero">
      {/* Left: Text Content */}
      <div className="w-full mt-0 md:w-1/2 flex flex-col items-start">
        <h1 className="text-white text-4xl font-bold mb-3">
          Hi,<br />
          I'm <span className="text-black fade-in">YOGESH</span>
        </h1>
        <p className="text-2xl font-bold text-[#BF587A] mb-6 text-justify border-[black] bg-secondary py-2 px-3">Full-Stack Developer</p>
 {/* <p className=" text-[#BF587A] font-hero-font font-bold mb-6 text-justify border-2 border-[black] bg-secondary py-2 px-3">HTML,CSS,Bootstrap,Javascript,Jquery,Php,Mysql,React</p> */}
        {/* Social Icons */}
        <div className="flex space-x-5">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/3 mt-10 md:mt-0 flex justify-center">
        <marquee behavior="slide" direction="up" scrollamount="10" loop="1" className="p-2">
        <img
          src={heroImg}
          alt="Hero"
          className=" h-[300px] md:h-[450px] w-full rounded-lg shadow-lg object-cover cursor-pointer"
        />
        </marquee>
      </div>
    </section>
  );
};
