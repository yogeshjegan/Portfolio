import React from 'react';
import { FaLinkedin, FaInstagramSquare ,FaGithub } from 'react-icons/fa';
import { SiIndeed } from 'react-icons/si';

export const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center bg-secondary text-black px-5 py-4">
      <div className="mb-2 md:mb-0 text-sm">&copy; Yogee 2025</div>
      <div className="flex gap-4 py-2">
         <a target="blank " href='https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3BtqaaOYfoQj2%2B27%2BoElSRPA%3D%3D' className='pr-5 hover:text-brandPink'><FaLinkedin size={20} /></a>
                            <a href='https://www.instagram.com/mr_yogie._official?igsh=czcydzhlZjJsZzQ3' target='blank' className='pr-5 hover:text-brandPink'><FaInstagramSquare size={20} /></a>
                            <a href='https://github.com/yogeshjegan' target='blank' className='pr-5 hover:text-brandPink'><FaGithub size={20} /></a>
                            <a href='https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage' target='blank' className='hover:text-brandPink'><SiIndeed size={20} /></a>
       
      </div>
    </footer>
  );
};
