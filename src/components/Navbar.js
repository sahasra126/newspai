// import React from "react";

// function Navbar({ dark, setDark }) {
//   return (
//     <nav className={dark ? "bg-gray-800 text-white p-4" : "bg-white p-4 shadow"}>
//       <div className="container mx-auto flex justify-between items-center">
//         <h1 className="text-2xl font-bold">News App</h1>

//         <button
//           onClick={() => setDark(!dark)}
//           className="px-3 py-1 rounded bg-blue-500 text-white"
//         >
//           {dark ? "Light Mode" : "Dark Mode"}
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import React from "react";

function Navbar({ dark, setDark }) {
  return (
    <nav
      className={
        dark
          ? "bg-gray-900/80 backdrop-blur-md text-white shadow-lg"
          : "bg-white/80 backdrop-blur-md shadow-md"
      }
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-3xl font-extrabold tracking-wide">
          <span className="text-blue-500">News</span>Feed
        </h1>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setDark(!dark)}
          className="
            flex items-center gap-2 px-4 py-2
            rounded-xl font-medium transition-all duration-300
            shadow-sm
            bg-blue-600 text-white hover:bg-blue-700
            active:scale-95
          "
        >
          {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
