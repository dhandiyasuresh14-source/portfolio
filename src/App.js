import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import BlogDetail from "./BlogDetail";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToSection() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return null;
}

function App() {
  return (
<Router>
  <ScrollToSection />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/blog/:id" element={<BlogDetail />} />
  </Routes>
</Router>
  );
}

export default App;