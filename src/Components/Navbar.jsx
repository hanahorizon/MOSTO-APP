"use client";

import Image from "next/image";
import React, { useState } from "react";
import Button from "./Button";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 h-22 flex items-center justify-between">

        <Image
          src="/Images/logo.webp"
          alt="Logo"
          width={150}
          height={70}
          priority
          className="object-contain"
          style={{ height: "auto" }}
        />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 text-lg font-semibold cursor-pointer">
            <li>Features</li>
            <li>Why Mosto</li>
            <li>Virtual Card</li>
          </ul>
          <Button text="Download Now" />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6 text-lg font-semibold">
            <li>Features</li>
            <li>Why Mosto</li>
            <li>Virtual Card</li>
            <Button text="Download Now" />
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;