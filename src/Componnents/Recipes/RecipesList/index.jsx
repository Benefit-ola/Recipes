import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../RecipeCard";
import { BiSearch } from "react-icons/bi";

const difficulties = ["All", "Easy", "Medium", "Hard"];

const RecipesList = () => {
  const [recipes,    setRecipes]    = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [search,     setSearch]     = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [error,      setError]      = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res  = await fetch("https://dummyjson.com/recipes?limit=50");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setRecipes(data.recipes);
      } catch (err) {
        setError("Failed to load recipes. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  const filtered = recipes.filter((r) => {
    const matchSearch     = r.name.toLowerCase().includes(search.toLowerCase());
    const matchDifficulty = difficulty === "All" || r.difficulty === difficulty;
    return matchSearch && matchDifficulty;
  });

  return (
    <div className="min-h-screen bg-[#fdfcfb]">

      {/* ── HERO BANNER ── */}
      <div className="bg-gray-950 px-6 py-16 md:py-24 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-[#D63384]" />
          <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#D63384]">
            Recipe Collection
          </span>
          <span className="h-[1px] w-8 bg-[#D63384]" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
          Discover <span className="text-[#D63384]">Recipes</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto leading-relaxed mb-8">
          Explore a curated collection of recipes from around the world — filter by difficulty and find your next favourite dish.
        </p>

        {/* search bar */}
        <div className="relative max-w-md mx-auto">
          <BiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D63384] focus:bg-white/15 transition-all backdrop-blur-sm"
          />
        </div>
      </div>

      {/* ── FILTERS + CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">

        {/* filter + count row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 flex-wrap">
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                  difficulty === d
                    ? "bg-[#D63384] text-white shadow-md shadow-pink-200"
                    : "bg-white border border-gray-200 text-gray-500 hover:border-[#D63384] hover:text-[#D63384]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400">
            {loading ? "Loading..." : `${filtered.length} recipe${filtered.length !== 1 ? "s" : ""} found`}
          </p>
        </div>

        {/* loading */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm animate-pulse">
                <div className="h-48 bg-gray-100" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* error */}
        {error && (
          <div className="text-center py-16">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* empty state */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🍽️</p>
            <p className="text-gray-500 text-sm">No recipes found for "{search}"</p>
            <button
              onClick={() => { setSearch(""); setDifficulty("All"); }}
              className="mt-4 text-xs text-[#D63384] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((recipe) => (
              <Card
                key={recipe.id}
                id={recipe.id}
                image={recipe.image}
                name={recipe.name}
                cuisine={recipe.cuisine}
                difficulty={recipe.difficulty}
                prepTimeMinutes={recipe.prepTimeMinutes}
                cookTimeMinutes={recipe.cookTimeMinutes}
                rating={recipe.rating}
                mealType={recipe.mealType}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipesList;
