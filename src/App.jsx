import React from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Services />

<div style={{background:"yellow",padding:"50px"}}>
  
</div>

<Projects />

<div style={{background:"lime",padding:"50px"}}>
  
</div>

<Experience />

<Contact />
      <Footer />
    </>
  );
}

export default App;