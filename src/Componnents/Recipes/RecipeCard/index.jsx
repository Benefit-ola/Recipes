import React from "react";
import { Link } from "react-router-dom";
import { BiTime, BiStar } from "react-icons/bi";
import { GiKnifeFork } from "react-icons/gi";

const difficultyColor = {
  Easy:   "bg-emerald-50 text-emerald-600 border-emerald-200",
  Medium: "bg-amber-50 text-amber-600 border-amber-200",
  Hard:   "bg-red-50 text-red-500 border-red-200",
};

const Card = ({ id, image, name, cuisine, difficulty, prepTimeMinutes, cookTimeMinutes, rating, mealType }) => {
  const totalTime = (prepTimeMinutes || 0) + (cookTimeMinutes || 0);

  return (
    <Link to={`/recipe/${id}`} className="group block">
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

        {/* image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* meal type badge */}
          {mealType && (
            <span className="absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 border border-gray-100 capitalize">
              {Array.isArray(mealType) ? mealType[0] : mealType}
            </span>
          )}
          {/* rating */}
          {rating && (
            <span className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 border border-gray-100">
              <BiStar className="text-yellow-400" />
              {rating}
            </span>
          )}
        </div>

        {/* content */}
        <div className="p-4">
          <h2 className="font-bold text-gray-900 text-sm leading-snug mb-2 group-hover:text-[#D63384] transition-colors line-clamp-2">
            {name}
          </h2>

          <div className="flex items-center gap-2 mb-3 flex-wrap">
            {cuisine && (
              <span className="text-[10px] text-gray-400 font-medium">{cuisine}</span>
            )}
            {difficulty && (
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${difficultyColor[difficulty] || difficultyColor.Easy}`}>
                {difficulty}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-50 pt-3">
            <span className="flex items-center gap-1">
              <BiTime className="text-[#D63384]" />
              {totalTime} mins
            </span>
            <span className="flex items-center gap-1">
              <GiKnifeFork className="text-[#D63384]" />
              View recipe →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
