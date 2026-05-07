import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Clients from "./components/Clients";
import Work from "./components/Work";
import Statistics from "./components/Statistics";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import bg from "./components/image/bg.jpg";
import "./styles/global.css";

function Home() {
  return (
<div
  style={{
    backgroundImage: `url(${bg})`,
    height: "100vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Clients />
      <Work />
      <Statistics />
      <Blog />
      <Contact />
      <MapSection />
      <Footer />
    </div>
  );
}

export default Home;