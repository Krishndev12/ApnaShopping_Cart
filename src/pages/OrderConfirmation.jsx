import React from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const OrderConfirmation = ({ deliveryDetails, theme }) => {
  const dark = theme === "dark";

  return (
    <div className="container mx-auto md:px-8 pt-12">
      <div
        className={`p-12 rounded-3xl shadow-2xl max-w-2xl mx-auto text-center mt-12 border border-green-700 ${
          dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
      >
        <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6 drop-shadow-lg" />

        <h2 className="text-4xl font-extrabold mb-4">Order Confirmed!</h2>

        <p
          className={`text-lg mb-6 ${dark ? "text-gray-300" : "text-gray-600"}`}
        >
          Your transaction is complete. A confirmation email has been sent to
          your account.
        </p>

        <div className="p-6 bg-green-900/10 border border-green-700 rounded-xl font-mono text-left inline-block text-green-600 text-sm">
          <p className="font-semibold text-lg mb-1">{deliveryDetails?.name}</p>
          <p>{deliveryDetails?.address}</p>
          <p>
            {deliveryDetails?.city}, {deliveryDetails?.zip}
          </p>
        </div>

        <Link
          to="/"
          className="mt-10 px-4 py-4 bg-orange-600 text-white font-extrabold rounded-full shadow-lg hover:bg-orange-700 transition duration-300 flex items-center justify-center uppercase tracking-wider"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
