import React from "react";
import { initialProducts } from "../data/product";
import { Tag } from "lucide-react";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((p) => p.category)),
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory, theme }) => {
  return (
    <div
      className={`flex flex-wrap gap-3 border-b pb-6 ${
        theme === "dark" ? "border-gray-800" : "border-gray-300"
      }`}
    >
      <Tag className="w-5 h-5 text-orange-500 mt-2 mr-2 hidden sm:block" />

      {availableCategories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-5 py-2 text-sm font-bold rounded-full transition duration-200 shadow-md ${
            selectedCategory === category
              ? "bg-orange-600 text-white shadow-orange-800/50"
              : theme === "dark"
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400 border border-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-100 hover:text-orange-600 border border-gray-300"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
