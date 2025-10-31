// import React from "react";

// function NewsCard({ article }) {
//   return (
//     <div className="bg-white rounded shadow p-3">
//       <img
//         src={article.image_url || "https://via.placeholder.com/300"}
//   alt={article.title}
//       />

//       <h2 className="font-bold text-lg mt-2">{article.title}</h2>
//       <p className="text-gray-700 mt-2">{article.description}</p>

//       <a
//         href={article.url}
//         target="_blank"
//         rel="noreferrer"
//         className="text-blue-500 mt-2 inline-block"
//       >
//         Read More →
//       </a>
//     </div>
//   );
// }

// export default NewsCard;
import React from "react";

function NewsCard({ article }) {
  return (
    <div className="bg-white rounded shadow p-3">
      <img
        src={article.image_url || "https://via.placeholder.com/300"}
  alt={article.title}
      />

      <h2 className="font-bold text-lg mt-2">{article.title}</h2>
      <p className="text-gray-700 mt-2">{article.description}</p>

      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        className="text-blue-500 mt-2 inline-block"
      >
        Read More →
      </a>
    </div>
  );
}

export default NewsCard;
