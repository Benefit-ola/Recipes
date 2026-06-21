import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { BiTime, BiStar, BiArrowBack } from "react-icons/bi";
import { GiKnifeFork } from "react-icons/gi";
import { MdOutlinePeopleAlt, MdOutlineLocalFireDepartment } from "react-icons/md";

const difficultyColor = {
  Easy:   "bg-emerald-50 text-emerald-600 border-emerald-200",
  Medium: "bg-amber-50 text-amber-600 border-amber-200",
  Hard:   "bg-red-50 text-red-500 border-red-200",
};

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe,  setRecipe]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setRecipe(data);
      } catch {
        setError("Recipe not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-[#fdfcfb] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-[#D63384] border-t-transparent animate-spin" />
        <p className="text-sm text-gray-400">Loading recipe...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#fdfcfb] flex flex-col items-center justify-center gap-4">
      <p className="text-4xl">🍽️</p>
      <p className="text-gray-500 text-sm">{error}</p>
      <Link to="/" className="text-sm text-[#D63384] hover:underline">← Back to recipes</Link>
    </div>
  );

  const totalTime = (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0);

  return (
    <div className="min-h-screen bg-[#fdfcfb]">

      {/* back button */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#D63384] transition-colors mb-8"
        >
          <BiArrowBack />
          Back to recipes
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT — IMAGE */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-[340px] md:h-[420px] object-cover"
              />
              {recipe.difficulty && (
                <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full border ${difficultyColor[recipe.difficulty] || difficultyColor.Easy}`}>
                  {recipe.difficulty}
                </span>
              )}
              {recipe.rating && (
                <span className="absolute top-4 right-4 flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gray-100 text-gray-700">
                  <BiStar className="text-yellow-400" />
                  {recipe.rating} · {recipe.reviewCount} reviews
                </span>
              )}
            </div>

            {/* stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <BiTime className="text-[#D63384]" />,                    label: "Total Time",  value: `${totalTime} mins` },
                { icon: <MdOutlinePeopleAlt className="text-[#D63384]" />,        label: "Servings",    value: recipe.servings },
                { icon: <MdOutlineLocalFireDepartment className="text-[#D63384]"/>,label: "Calories",   value: `${recipe.caloriesPerServing} kcal` },
                { icon: <GiKnifeFork className="text-[#D63384]" />,               label: "Cuisine",     value: recipe.cuisine },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                  <div className="text-xl">{stat.icon}</div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">{stat.label}</p>
                    <p className="text-sm font-semibold text-gray-800">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* tags */}
            {recipe.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag) => (
                  <span key={tag} className="text-[11px] px-3 py-1 rounded-full bg-pink-50 text-[#D63384] border border-pink-200">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — DETAILS */}
          <div className="flex flex-col gap-6">

            {/* title */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-6 bg-[#D63384]" />
                <span className="text-[10px] uppercase tracking-widest text-[#D63384] font-medium capitalize">
                  {Array.isArray(recipe.mealType) ? recipe.mealType.join(", ") : recipe.mealType}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {recipe.name}
              </h1>
              <div className="flex gap-3 mt-3 text-xs text-gray-400">
                <span>Prep: {recipe.prepTimeMinutes} mins</span>
                <span>·</span>
                <span>Cook: {recipe.cookTimeMinutes} mins</span>
              </div>
            </div>

            {/* ingredients */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">
                Ingredients
              </h2>
              <ul className="space-y-2">
                {Array.isArray(recipe.ingredients)
                  ? recipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D63384] mt-2 flex-shrink-0" />
                        {ing}
                      </li>
                    ))
                  : <p className="text-sm text-gray-500">{recipe.ingredients}</p>
                }
              </ul>
            </div>

            {/* instructions */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">
                Instructions
              </h2>
              <ol className="space-y-4">
                {Array.isArray(recipe.instructions)
                  ? recipe.instructions.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#D63384] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-sm text-gray-600 leading-relaxed">{step}</p>
                      </li>
                    ))
                  : <p className="text-sm text-gray-500">{recipe.instructions}</p>
                }
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
