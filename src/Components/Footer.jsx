import React from "react";

const Footer = () => {
  return (
    <footer className="relative pt-28 pb-10 text-center 
    bg-[linear-gradient(120deg,#dfe8ff_0%,#f6e5ff_100%)]">

      <div className="absolute top-0 left-0 w-full h-40 
      bg-[linear-gradient(120deg,#dfe8ff_0%,#f6e5ff_100%)] 
      rounded-b-[200px] -z-10"></div>


      <div className="flex flex-wrap justify-center items-center gap-4 text-[#2c3a73] font-medium px-6">
  <a href="#">About</a>
  <span className="hidden sm:block">|</span>

  <a href="#">FAQs</a>
  <span className="hidden sm:block">|</span>

  <a href="#">Contact</a>
  <span className="hidden sm:block">|</span>

  <a href="#">Terms of Service</a>
  <span className="hidden sm:block">|</span>

  <a href="#">Privacy</a>
</div>


      <div className="max-w-4xl mx-auto border-t border-[#2c3a73] opacity-40 mt-10"></div>


      <p className="mt-6 text-[#2c3a73] text-sm">
        Copyright © 2026. All Rights Reserved By Mosto
      </p>

    </footer>
  );
};

export default Footer;