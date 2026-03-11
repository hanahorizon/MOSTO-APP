"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaGooglePlusG,
  FaInstagram,
} from "react-icons/fa";
import { IoSend } from "react-icons/io5";

const CtaSection = () => {
  return (
    <section className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#f6f7fb] overflow-hidden">



      <div className="relative max-w-4xl mx-auto bg-white shadow-xl rounded-xl py-10 sm:py-14 px-6 sm:px-10 text-center">


        <div className="flex justify-center mb-6">
          <Image
            src="/Images/logo.webp"
            alt="Mosto Logo"
            width={120}
            height={40}
          />
        </div>


        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-0 
max-w-xl mx-auto border rounded-lg sm:rounded-full px-4 sm:px-6 py-2 shadow-sm">

          <input
            type="email"
            placeholder="Your Email Address"
            className="flex-1 w-full outline-none text-gray-600 bg-transparent py-2"
          />

          <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition w-full sm:w-auto flex items-center justify-center">
            <IoSend size={18} />
          </button>

        </div>


        <div className="mt-8">

          <ul className="flex flex-wrap justify-center gap-4">

            <li className="social-icon">
              <FaFacebookF />
            </li>

            <li className="social-icon">
              <FaTwitter />
            </li>

            <li className="social-icon">
              <FaPinterestP />
            </li>

            <li className="social-icon">
              <FaGooglePlusG />
            </li>

            <li className="social-icon">
              <FaInstagram />
            </li>

          </ul>

        </div>

      </div>
    </section>
  );
};

export default CtaSection;