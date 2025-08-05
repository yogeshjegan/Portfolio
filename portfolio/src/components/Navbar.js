import React, { useState } from 'react';
import { Bars3Icon } from '@heroicons/react/24/solid';

export const Navbar = () => {
  const [toggle, setTogglemenu] = useState(false);

  return (
    <header className="flex justify-between items-center px-5 py-4 bg-primary fixed top-0 w-full z-50">
      <a href="#" className="font-bold text-white text-xl">YOGE</a>

      {/* Desktop Nav */}
      <nav className="hidden md:block">
        <ul className="flex gap-6 text-white">
          <li><a href='/'>Home</a></li>
          <li><a href='#about'>About</a></li>
          <li><a href='#project'>Projects</a></li>
          <li><a href='#resume'>Resume</a></li>
          <li><a href='#contact'>Contact</a></li>
        </ul>
      </nav>

      {/* Mobile Nav Toggle */}
      <button onClick={() => setTogglemenu(!toggle)} className="block md:hidden">
        <Bars3Icon className="text-white h-6" />
      </button>

      {/* Mobile Nav */}
      {toggle && (
        <nav className="absolute top-full left-0 w-full bg-secondary md:hidden">
          <ul className="flex flex-col gap-3 p-4 text-black justify-center" onClick={() => setTogglemenu(!toggle)}>
            <li><a href='/'>Home</a></li>
          <li><a href='#about'>About</a></li>
          <li><a href='#project'>Projects</a></li>
          <li><a href='#resume'>Resume</a></li>
          <li><a href='#contact'>Contact</a></li>
          </ul>
        </nav>
      )}
      
    </header>
   
  );
};
