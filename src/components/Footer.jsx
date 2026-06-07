import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full min-h-[50vh] flex flex-col justify-between">

      {/* Top Section */}
      <div className="grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-white text-xl font-bold mb-4">
            Harsh Raj
          </h3>

          <p className="text-gray-400 leading-relaxed">
            AI Engineer, Data Engineering Enthusiast,
            Research-Oriented Developer focused on building
            intelligent systems and scalable applications.
          </p>
        </div>

        <div className="md:text-center">
          <h4 className="text-white font-semibold mb-4">
            Quick Links
          </h4>

          <div className="flex flex-col gap-2">
            <a href="#about" className="hover:text-white transition">
              About
            </a>

            <a href="#services" className="hover:text-white transition">
              Expertise
            </a>

            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>

        <div className="md:text-right">
          <h4 className="text-white font-semibold mb-4">
            Connect
          </h4>

          <div className="flex flex-col gap-2">
            <a
              href="mailto:harshraj@srmap.edu.in"
              className="hover:text-white transition"
            >
              harshraj@srmap.edu.in
            </a>

            <a
              href="https://github.com/HxrshRaj"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="www.linkedin.com/in/harsh-raj-7a26ab314"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>
        </div>

      </div>
            {/* Giant Name */}
      <div className="w-full flex justify-center items-center py-16 md:py-24 overflow-hidden">
        <h2 className="text-[16vw] md:text-[14vw] leading-none font-black tracking-tighter text-white/10 select-none text-center">
          HARSH
        </h2>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Harsh Raj. All Rights Reserved.
        </p>

        <p className="text-gray-500 text-sm">
          Built with React • Tailwind CSS • Framer Motion
        </p>

      </div>

    </footer>
  );
};

export default Footer;