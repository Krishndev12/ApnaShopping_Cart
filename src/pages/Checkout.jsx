import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import OrderConfirmation from "./OrderConfirmation";
import { Package, MapPin } from "lucide-react";

const Checkout = ({ theme }) => {
  const { cartTotal, clearCart, cart } = useCart();
  const dark = theme === "dark";

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;
  }

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <h2
        className={`text-5xl font-extrabold mb-10 tracking-tight ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        Finalize Order
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping Information */}
        <div
          className={`lg:col-span-2 p-8 rounded-2xl shadow-2xl border ${
            dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
          }`}
        >
          <h3 className="text-3xl font-bold text-orange-500 mb-6 flex items-center gap-3 border-b border-gray-500/30 pb-4">
            <MapPin className="w-7 h-7" />
            <span>Shipping Information</span>
          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {Object.keys(deliveryDetails).map((key) => (
              <div key={key}>
                <label
                  htmlFor={key}
                  className={`block text-sm font-semibold capitalize mb-1 ${
                    dark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {key === "zip" ? "Pin Code" : key}
                </label>

                <input
                  type={key === "zip" ? "number" : "text"}
                  id={key}
                  name={key}
                  value={deliveryDetails[key]}
                  onChange={handleChange}
                  required
                  className={`mt-1 block w-full px-5 py-3 border rounded-xl shadow-inner outline-none focus:ring-2 focus:ring-orange-500 ${
                    dark
                      ? "border-gray-700 text-white bg-gray-800 placeholder-gray-500"
                      : "border-gray-300 text-gray-900 bg-gray-50 placeholder-gray-400"
                  }`}
                />
              </div>
            ))}

            <div className="pt-6">
              <button
                type="submit"
                className="w-full py-4 bg-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg hover:bg-orange-700 transition uppercase tracking-wider"
              >
                ₹ Pay and Confirm Order (₹{cartTotal.toFixed(2)})
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div
          className={`lg:col-span-1 p-8 rounded-2xl shadow-2xl sticky top-20 h-fit border ${
            dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
          }`}
        >
          <h3
            className={`text-3xl font-bold mb-5 border-b pb-3 flex items-center gap-2 ${
              dark
                ? "text-white border-gray-700"
                : "text-gray-900 border-gray-200"
            }`}
          >
            <Package className="w-6 h-6 text-orange-400" />
            <span>Summary</span>
          </h3>

          <div
            className={`space-y-4 ${dark ? "text-gray-400" : "text-gray-600"}`}
          >
            {cart.map((item) => (
              <div
                key={item.id}
                className={`flex justify-between text-base border-b pb-2 ${
                  dark ? "border-gray-800" : "border-gray-200"
                }`}
              >
                <span className={dark ? "text-gray-300" : "text-gray-700"}>
                  {item.name}
                </span>

                <span className="font-medium text-orange-500">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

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
                Total Due:
              </span>

              <span className="text-3xl font-extrabold text-orange-500">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
