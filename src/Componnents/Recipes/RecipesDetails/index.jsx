import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import Card from "../../../component/Card";

const RecipeDetails = () => {
  const { id } = useParams(); 
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/recipes/${id}`);

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const data = await response.json();
        setRecipe(data);
      } catch (error) {
        console.log("error", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  
  if (loading) {
    return (
      <div className="bg-gray-800 text-white min-h-screen flex items-center justify-center">
        Loading recipe...
      </div>
    );
  }

  
  if (!recipe) {
    return <p className="text-white ">Recipe not found</p>;
  }

  return (
    <div className="bg-red-500   text-white min-h-screen p-6">
      <h1 className="md:text-5xl text-3xl mb-7 font-bold text-center  ">Recipe Details</h1>
      <div className="flex-col gap-5 justify-center items-start w-full md:flex md:flex-row">
        <div>
          <img src={recipe.image} alt="" className=" w-full mb-4 rounded-md md:w-[140rem] h-fit " />
        </div>

        <div className="   ">
          <div>
            {" "}
            <h2 className="text-3xl mb-4 md:text-4xl font-extrabold ">{recipe.name}</h2>
          </div>
          <h2 className=" text-2xl md:text-4xl font-bold">Ingredients</h2>
          <p className="mb-1 text-xl ">{recipe.ingredients}</p>
          <h2  className="text-2xl md:text-4xl font-bold">Instructions</h2>
          <p className="mb-1 text-lg ">{recipe.instructions}</p>
          <div className=" mb-1 text-lg">
            <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
            <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
            <p>Servings: {recipe.servings}</p>
            <p>Difficulty: {recipe.difficulty}</p>
            <p>Cuisine: {recipe.cuisine}</p>
            <p>Calories Per Serving: {recipe.caloriesPerServing}</p>
            {/* <p>Tags: {recipe.tags.join(", ")}</p> */}
            {/* <p>User ID: {recipe.userId}</p>
            <p>Rating: {recipe.rating}</p> */}
            {/* <p>Review Count: {recipe.reviewCount}</p> */}
            <p>Meal Type: {recipe.mealType}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
