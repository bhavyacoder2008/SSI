import { useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Product from "./Pages/Product";

export default function App() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1)) || document.getElementById("main");
    target.focus({ preventScroll: true });
    if (hash) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Product />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
