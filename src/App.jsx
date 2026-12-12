import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductDetail from "./pages/ProductDetail";
import Footer from "./components/Footer";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer, Bounce } from "react-toastify";

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        theme={theme}
        transition={Bounce}
      />

      <div className="min-h-screen flex flex-col font-sans">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ProductList theme={theme} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart theme={theme} />} />
            <Route path="/checkout" element={<Checkout theme={theme} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
