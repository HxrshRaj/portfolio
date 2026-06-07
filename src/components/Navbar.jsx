import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    "About",
    "Services",
    "Projects",
    "Experience",
    "Contact",
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/40 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#"
          className="text-white text-2xl md:text-3xl font-black tracking-tight"
        >
          Harsh Raj
          <span className="text-[#ff2a2a]">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/80 hover:text-white font-medium transition duration-300 relative group"
            >
              {link}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#ff2a2a] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition duration-300"
          >
            GitHub
          </a>

          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-[#ff2a2a] text-white font-semibold hover:scale-105 transition duration-300"
          >
            Contact
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>
            {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen
            ? "max-h-[500px] opacity-100 bg-black/95 backdrop-blur-md"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">

          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-semibold border-b border-white/10 pb-3 hover:text-[#ff2a2a] transition duration-300"
            >
              {link}
            </a>
          ))}

          <div className="flex flex-col gap-3 mt-4">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-center px-5 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition duration-300"
            >
              GitHub
            </a>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-center px-5 py-3 rounded-full bg-[#ff2a2a] text-white font-bold hover:opacity-90 transition duration-300"
            >
              Contact Me
            </a>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;