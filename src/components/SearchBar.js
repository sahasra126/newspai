// import React, { useState } from "react";

// function SearchBar({ setQuery }) {
//   const [text, setText] = useState("");

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (text.trim() !== "") {
//       setQuery(text);
//     }
//   };

//   return (
//     <form onSubmit={handleSearch} className="flex gap-2 mt-4">
//       <input
//         type="text"
//         placeholder="Search news..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         className="flex-1 p-2 border rounded"
//       />
//       <button className="px-4 bg-blue-600 text-white rounded">Search</button>
//     </form>
//   );
// }

// export default SearchBar;
import React, { useState } from "react";

function SearchBar({ setQuery }) {
  const [text, setText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      setQuery(text);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex gap-3 mt-6 w-full max-w-2xl mx-auto"
    >
      <input
        type="text"
        placeholder="Search news..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="
          flex-1 px-4 py-2 
          rounded-xl 
          border border-gray-300 
          shadow-sm
          focus:ring-2 focus:ring-blue-500 
          focus:border-blue-500 
          outline-none
          transition
          bg-white
        "
      />

      <button
        className="
          px-5 py-2 
          bg-blue-600 
          text-white 
          font-medium 
          rounded-xl 
          shadow 
          hover:bg-blue-700 
          transition
        "
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
