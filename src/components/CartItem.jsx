import React from "react";
import { useCart } from "../context/CartContext";
import { X } from "lucide-react";

const CartItem = ({ item, theme }) => {
  const { addToCart, removeFromCart } = useCart();
  const dark = theme === "dark";

  const increaseQ = () => addToCart(item);
  const descreaseQ = () => removeFromCart(item.id);

  return (
    <div
      className={`flex flex-col items-center sm:flex-row justify-between p-4 sm:p-6 mb-4 rounded-xl shadow-2xl transition duration-300 hover:border-orange-600/50 border ${
        dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      }`}
    >
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-lg border-2 border-gray-700"
        />

        <div className="grow">
          <h3
            className={`text-xl font-bold line-clamp-1 ${
              dark ? "text-white" : "text-gray-900"
            }`}
          >
            {item.name}
          </h3>

          <p className="text-lg text-orange-500 font-semibold">
            ₹{item.price.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-2/5 sm:mt-0 space-x-4">
        <div
          className={`flex items-center border rounded-full overflow-hidden shadow-lg ${
            dark ? "border-gray-700" : "border-gray-300"
          }`}
        >
          <button
            onClick={descreaseQ}
            className={`p-2 transition duration-150 w-8 h-8 items-center justify-center ${
              dark
                ? "text-gray-400 bg-gray-800 hover:bg-gray-700"
                : "text-gray-700 bg-gray-100 hover:bg-gray-200"
            }`}
          >
            -
          </button>

          <span
            className={`px-3 text-base font-bold ${
              dark ? "text-white bg-gray-800" : "text-gray-900 bg-gray-100"
            }`}
          >
            {item.quantity}
          </span>

          <button
            onClick={increaseQ}
            className={`p-2 transition duration-150 w-8 h-8 items-center justify-center ${
              dark
                ? "text-gray-400 bg-gray-800 hover:bg-gray-700"
                : "text-gray-700 bg-gray-100 hover:bg-gray-200"
            }`}
          >
            +
          </button>
        </div>

        <p className="font-extrabold text-orange-500 w-24 text-right hidden md:block">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>

        <button
          onClick={() => removeFromCart(item.id, true)}
          className="p-3 bg-red-800/20 text-red-500 rounded-full hover:bg-red-800/40 transition duration-150 shadow-md"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
