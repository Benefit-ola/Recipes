import RecipeDetails from "../../Componnents/Recipes/RecipesDetails";
import RecipesList from "../../Componnents/Recipes/RecipesList";
import { recipeDetails, recipelist } from "../Path";

export const navigators =[
  {
  path : recipelist,
  element : <RecipesList/>
 },
  {
  path : recipeDetails,
  element : <RecipeDetails/>
 },
]