import React from "react";
import { Search } from "lucide-react";

const SearchFilter = ({ searchTerm, setSearchTerm, theme }) => {
  return (
    <div
      className={`mb-5 p-5 rounded-2xl shadow-xl border ${
        theme === "dark"
          ? "bg-gray-900 border-gray-800"
          : "bg-white border-gray-200"
      }`}
    >
      <div
        className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 ${
          theme === "dark"
            ? "bg-gray-800 border-gray-700"
            : "bg-gray-50 border-gray-300"
        }`}
      >
        <Search className="w-5 h-5 text-gray-500 ml-4" />

        <input
          type="text"
          placeholder="Search high-performance product by name or feature..."
          className={`w-full p-4 outline-none text-base font-medium ${
            theme === "dark"
              ? "text-white bg-gray-800 placeholder-gray-500"
              : "text-gray-900 bg-gray-50 placeholder-gray-400"
          }`}
          aria-label="Search Products"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SearchFilter;
