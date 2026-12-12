import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product, theme }) => {
  const { addToCart } = useCart();

  return (
    <div
      className={`rounded-2xl shadow-xl overflow-hidden flex flex-col h-full transition duration-500 transform border group hover:scale-[1.03] ${
        theme === "dark"
          ? "bg-gray-900 border-gray-800 hover:shadow-orange-900/40"
          : "bg-white border-gray-200 hover:shadow-orange-200"
      }`}
    >
      <Link
        to={`/product/${product.id}`}
        className="relative cursor-pointer overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover object-center transition duration-500 group-hover:scale-110 group-hover:opacity-90"
        />

        <div className="absolute bottom-0 left-0 bg-orange-600/95 text-white px-5 py-2 text-xl font-extrabold rounded-tr-xl shadow-lg">
          ₹{product.price.toFixed(2)}
        </div>
      </Link>

      <div className="p-5 flex flex-col grow">
        <Link to={`/product/${product.id}`}>
          <h3
            className={`text-2xl font-extrabold mb-2 cursor-pointer hover:text-orange-400 transition duration-200 line-clamp-1 ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <p
          className={`text-sm mb-4 line-clamp-3 ${
            theme === "dark" ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {product.description}
        </p>

        <div
          className={`flex items-center text-xs mb-4 ${
            theme === "dark" ? "text-gray-500" : "text-gray-600"
          }`}
        >
          <span
            className={`px-3 py-1 border rounded-full font-semibold ${
              theme === "dark"
                ? "bg-gray-800 border-gray-700"
                : "bg-gray-100 border-gray-300"
            }`}
          >
            {product.category}
          </span>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full py-3 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
