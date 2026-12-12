import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { ShoppingCart, ChevronLeft, Zap } from "lucide-react";

const Cart = ({ theme }) => {
  const { cart, cartTotal, cartCount } = useCart();
  const dark = theme === "dark";

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <div className="flex items-center mb-10">
        <Link
          to="/"
          className={`flex items-center hover:text-orange-400 transition font-semibold text-lg ${
            dark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <ChevronLeft className="w-6 h-6 mr-1" />
          <span>Back to Store</span>
        </Link>
      </div>

      <h2
        className={`text-4xl font-extrabold mb-10 tracking-tight ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        Shopping Cart ({cartCount})
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div
          className={`lg:col-span-1 p-8 rounded-2xl shadow-2xl sticky top-20 h-fit border ${
            dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
          }`}
        >
          <h3
            className={`text-3xl font-bold mb-5 border-b pb-3 ${
              dark
                ? "text-white border-gray-700"
                : "text-gray-900 border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-orange-400">₹</span>
              <span>Order Total</span>
            </div>
          </h3>

          <div
            className={`space-y-4 ${dark ? "text-gray-400" : "text-gray-600"}`}
          >
            <div className="flex justify-between text-xl">
              <span>SubTotal :</span>
              <span
                className={`font-semibold ${
                  dark ? "text-white" : "text-gray-900"
                }`}
              >
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-xl">
              <span>Shipping (Express):</span>
              <span className="font-semibold text-green-500">Free</span>
            </div>

            <div
              className={`flex justify-between pt-6 border-t ${
                dark ? "border-gray-700" : "border-gray-200"
              }`}
            >
              <span
                className={`text-2xl font-extrabold ${
                  dark ? "text-white" : "text-gray-900"
                }`}
              >
                Estimated Total:
              </span>

              <span className="text-2xl font-extrabold text-orange-500">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full mt-8 py-4 bg-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg hover:bg-orange-700 transition flex items-center justify-center gap-2 uppercase tracking-wider"
          >
            <Zap className="w-6 h-6" />
            <span>Proceed Securely</span>
          </Link>

          <p className="text-xs text-gray-500 text-center mt-4">
            All transactions are encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
