"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="relative flex flex-col w-full md:w-11/12 lg:w-10/12 xl:w-3/4 max-w-5xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">
        <div className="relative z-20 flex items-center justify-between md:justify-center px-4 md:px-6 py-2">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="md:hidden relative group py-1 flex items-center"
          >
            <div className="bg-white rounded-full px-3.5 py-1 shadow-sm flex items-center">
              <Image
                src="/images/skillkwizz_logo.png"
                alt="SkillKwiz - How much do you know?"
                width={170}
                height={44}
                priority
                className="h-9 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-20 p-1"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-center md:gap-3 lg:gap-6 md:flex-1">
            <Link
              href="/"
              className="relative group py-1 flex items-center shrink-0"
            >
              <div className="bg-white rounded-full px-4 py-1.5 shadow-sm flex items-center transition-transform duration-200 group-hover:scale-[1.02]">
                <Image
                  src="/images/skillkwizz_logo.png"
                  alt="SkillKwiz - How much do you know?"
                  width={200}
                  height={52}
                  priority
                  className="h-10 lg:h-11 w-auto object-contain"
                />
              </div>
            </Link>

            <Link
              href="/"
              className={`relative group py-3 px-2 text-sm md:px-2.5 lg:text-base whitespace-nowrap transition-all ${
                pathname === "/"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Home</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/about"
              className={`relative group py-3 px-2 text-sm md:px-2.5 lg:text-base whitespace-nowrap transition-all ${
                pathname === "/about"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>About Us</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className={`relative group py-3 px-2 text-sm md:px-2.5 lg:text-base whitespace-nowrap transition-all ${
                pathname === "/services"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Services</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className={`relative group py-3 px-2 text-sm md:px-2.5 lg:text-base whitespace-nowrap transition-all ${
                pathname === "/blog"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Blog</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services?mode=signup"
              className="bg-[#f73e5d] hover:bg-[#e12e4d] text-white px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors shadow-sm shrink-0"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl absolute top-0 left-0 w-full pt-20 shadow-lg transition-all duration-300 ease-in-out z-10">
            <Link
              href="/"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Home</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/about"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>About Us</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Services</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className="text-white relative group py-3 text-lg w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Blog</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services?mode=signup"
              className="mt-2 bg-[#f73e5d] hover:bg-[#e12e4d] text-white px-6 py-2 rounded-full text-base font-medium transition-colors shadow-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
