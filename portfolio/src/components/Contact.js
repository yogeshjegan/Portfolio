import React from 'react';
import resumeImg from '../assests/images/contact.png';
import { SiGmail } from 'react-icons/si';
import { PhoneIcon } from '@heroicons/react/24/solid';
import { FaPhone, FaPhoneSquare } from 'react-icons/fa';

export const Contact = () => {
    return (
        <section className="flex flex-col md:flex-row px-5 py-10 bg-primary" id='contact'>
            
            <div className=" w-full md:w-1/2 flex justify-center">
                <div className="flex flex-col justify-center px-5">
                    <h1 className="text-black font-bold text-4xl border-b-4 border-[#DFB3AA] w-[140px] mb-2">
                        Contact
                    </h1>
                   <p className="text-white text-lg pt-2">
  If you want to discuss more in detail, please contact me.
</p>

<p className="flex items-center gap-2 py-2 text-white">
  <SiGmail />
  <a href="mailto:yogeshjeganathan@gmail.com" className="hover:underline">
    yogeshjeganathan@gmail.com
  </a>
</p>

<p className="flex items-center gap-2 text-white">
  <FaPhone />
  <a href="tel:7639384577" className="hover:underline">
    7639384577
  </a>
</p>

                  

                </div>
            </div>
            <div className=" w-full md:w-1/2 mb-2 flex justify-center">
                <img src={resumeImg} alt="About" className="w-[300px ] h-[300px]" />
            </div>
        </section>
    );
};
