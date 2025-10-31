// import React from "react";

// function CategoryFilter({ setCategory }) {
//   const categories = [
//     "general",
//     "world",
//     "nation",
//     "business",
//     "technology",
//     "entertainment",
//     "sports",
//     "science",
//     "health",
//   ];

//   return (
//     <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
//       {categories.map((cat) => (
//         <button
//           key={cat}
//           onClick={() => setCategory(cat)}
//           className="px-4 py-1 bg-gray-300 rounded hover:bg-gray-400"
//         >
//           {cat}
//         </button>
//       ))}
//     </div>
//   );
// }

// export default CategoryFilter;

import React from "react";

function CategoryFilter({ setCategory }) {
  const categories = [
    "general",
    "world",
    "nation",
    "business",
    "technology",
    "entertainment",
    "sports",
    "science",
    "health",
  ];

  return (
    <div
      className="
        flex gap-3 mt-5
        overflow-x-auto no-scrollbar
        pb-2
      "
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="
            px-4 py-2 capitalize
            bg-gray-200 dark:bg-gray-700
            text-gray-800 dark:text-gray-200
            rounded-lg
            shadow-sm
            hover:bg-blue-600 hover:text-white
            transition-all duration-300
            whitespace-nowrap
          "
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
