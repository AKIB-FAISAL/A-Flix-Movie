import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    // Outer footer container: Fixed bottom, dark background, padding, and shadow
    <footer className=" bottom-0 left-0 w-full bg-gray-800 text-white p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
        
        {/* Copyright and Main Info Section */}
        <p className="order-2 md:order-1 mt-2 md:mt-0">
          &copy; {currentYear} My React App. All rights reserved.
        </p>
        
        {/* Development Attribution Section */}
        <div className="footer-developers order-1 md:order-2">
          <p className="font-semibold text-gray-400">
            Developed by: MD <span className=' text-yellow-600'>Akib</span> Faisal </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;