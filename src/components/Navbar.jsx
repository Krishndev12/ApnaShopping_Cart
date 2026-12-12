import React from "react";
import { Link } from "react-router-dom";
import { Home, ShoppingCart, Sun, Moon } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ theme, toggleTheme }) => {
  const { cartCount } = useCart();

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md shadow-xl border-b ${
        theme === "dark"
          ? "bg-gray-950/95 text-white border-orange-900"
          : "bg-white/95 text-gray-900 border-gray-200"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/">
          <div className="flex items-center space-x-3 cursor-pointer">
            <Home className="w-8 h-8 text-orange-400" />

            <h1 className="text-2xl md:text-4xl font-extrabold tracking-widest uppercase">
              APNA<span className="text-orange-400">STORE</span>
            </h1>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-3 rounded-xl border border-orange-400/50 hover:bg-orange-500/10 transition"
          >
            {theme === "dark" ? (
              <Sun className="w-6 h-6 text-orange-400" />
            ) : (
              <Moon className="w-6 h-6 text-gray-700" />
            )}
          </button>

          <Link
            to="/cart"
            className="relative p-3 bg-orange-500/10 rounded-xl hover:bg-orange-500/20 transition border border-orange-400/50"
          >
            <ShoppingCart className="w-6 h-6 text-orange-400" />

            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-full min-w-[24px] h-[20px]">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
