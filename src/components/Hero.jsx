import React, { useRef, useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroVideo from '../assets/hero video/harsh-intro.mp4';

const Hero = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });
  }, []);

  const toggleVideo = (e) => {
    e.stopPropagation();

    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        loop
        muted={false}
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45 z-10"></div>

      {/* Main Content */}
      <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">

        {/* Small Intro */}
        <p
          data-aos="fade-up"
          className="text-white uppercase tracking-[5px] font-semibold mb-4"
        >
          Welcome To My Portfolio
        </p>

        {/* Main Heading */}
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-white font-black leading-tight text-5xl md:text-7xl max-w-5xl"
        >
          Harsh Raj
        </h1>

        {/* Highlight */}
        <h2
          data-aos="fade-up"
          data-aos-delay="300"
          className="text-transparent [-webkit-text-stroke:1px_white] text-2xl md:text-4xl font-black mt-2"
        >
          AI Engineer • Data Engineer • Research Enthusiast
        </h2>

        {/* Description */}
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-white/90 text-base md:text-lg max-w-3xl mt-8 leading-relaxed"
        >
          Building intelligent systems using Agentic AI, Machine Learning,
          Computer Vision, and scalable Data Engineering solutions.
          Passionate about transforming complex problems into innovative,
          real-world applications.
        </p>

        {/* Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="500"
          className="flex flex-wrap gap-4 mt-10"
        >
          <a
  href="#projects"
  className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
>
  View Projects
</a>

          <a
  href="/resume.pdf"
  download="Harsh_Raj_Resume.pdf"
  className="px-7 py-3 border border-white text-white rounded-full font-bold hover:bg-white hover:text-black transition duration-300"
>
  Download Resume
</a>

          <a
  href="https://github.com/HxrshRaj"
  target="_blank"
  rel="noreferrer"
  className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
>
  GitHub
</a>
<a
  href="https://www.linkedin.com/in/harsh-raj-7a26ab314/"
  target="_blank"
  rel="noreferrer"
  className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
>
  LinkedIn
</a>
        </div>

        {/* Quick Stats */}
        <div
          data-aos="fade-up"
          data-aos-delay="700"
          className="flex flex-wrap gap-8 mt-12 text-white"
        >
          <div>
            <h3 className="text-3xl font-black">8.93</h3>
            <p className="text-sm uppercase tracking-wider">CGPA</p>
          </div>

          <div>
            <h3 className="text-3xl font-black">200+</h3>
            <p className="text-sm uppercase tracking-wider">DSA Problems</p>
          </div>

          <div>
            <h3 className="text-3xl font-black">3+</h3>
            <p className="text-sm uppercase tracking-wider">Major Projects</p>
          </div>

          <div>
            <h3 className="text-3xl font-black">1</h3>
            <p className="text-sm uppercase tracking-wider">Research Internship</p>
          </div>
        </div>
      </div>

      {/* Play Button */}
      <div
        onClick={toggleVideo}
        className="absolute right-8 bottom-8 z-30 cursor-pointer group"
      >
        <div className="w-20 h-20 rounded-full border border-white bg-black/30 backdrop-blur-md flex justify-center items-center group-hover:bg-[#ff2a2a] transition duration-500">
          {!isPlaying ? (
            <svg
              className="w-8 h-8 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg
              className="w-8 h-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;