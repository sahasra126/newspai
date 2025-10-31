import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import NewsCard from "./components/NewsCard";

const API_KEY = process.env.REACT_APP_API_KEY;

function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("latest");
  const [category, setCategory] = useState("top");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [dark, setDark] = useState(false);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      // const response = await fetch(
      //   `https://newsdata.io/api/1/latest?apikey=${API_KEY}&q=${query}&category=${category}`
      // );
 const response = await fetch(
      `https://newsdata.io/api/1/news?apikey=${API_KEY}&country=in&q=${query}&category=${category}`
    );

      const data = await response.json();
      
      // ✅ FIX: newsdata.io returns "results", not "articles"
      setArticles(Array.isArray(data.results) ? data.results : []);

    } catch (err) {
      console.error(err);
      setError(true);
    }

    setLoading(false);
  }, [query, category]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <div className={dark ? "bg-gray-900 text-white min-h-screen" : "bg-gray-100 min-h-screen"}>
      <Navbar dark={dark} setDark={setDark} />

      <div className="container mx-auto p-4">
        <SearchBar setQuery={setQuery} />
        <CategoryFilter setCategory={setCategory} />

        {loading && <p className="text-center text-xl mt-4">Loading...</p>}
        {error && <p className="text-center text-red-500 mt-4">Something went wrong</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {articles.map((article, i) => (
            <NewsCard key={i} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
