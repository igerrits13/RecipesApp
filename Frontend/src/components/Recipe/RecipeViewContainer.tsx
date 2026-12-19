import { useNavigate, useParams } from "react-router-dom";
import { useRecipeStore } from "../../store/RecipeStore";
import RecipeTitle from "./RecipeTitle";
import { useEffect, useState } from "react";
import RecipeImage from "./RecipeImage";
import RecipeDescription from "./RecipeDescription";
import RecipeIngredients from "./RecipeIngredients";
import RecipeSteps from "./RecipeSteps";
import RecipeChefNotes from "./RecipeChefNotes";
import RecipeLinkedRecipes from "./RecipeLinkedRecipes";
import RecipeComments from "./RecipeComments";

// RecipeViewContainer component is a container for components to display the current recipe
export default function RecipeViewContainer() {
  // Allow navigation
  const navigate = useNavigate();

  // Access the get recipe function from the recipe store
  const { getRecipe, isLoadingRecipe, getRecipeError } = useRecipeStore();
  const { recipeSlug } = useParams();

  useEffect(() => {
    if (recipeSlug) {
      getRecipe(recipeSlug);
    }
  }, [recipeSlug, getRecipe]);

  // If there is an error, navigate to the 404 page
  useEffect(() => {
    if (getRecipeError) {
      navigate("*", { replace: true });
    }
  }, [getRecipeError, navigate]);

  const [width, setWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  // Add an evenet listener to update the width state when the window is resized
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => setWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  if (isLoadingRecipe) return <></>;

  return (
    <div className="flex flex-col">
      <div className="md:grid md:grid-cols-[1fr_4fr]">
        <RecipeTitle />
        {width <= 768 ? (
          <>
            <RecipeImage /> <RecipeDescription />
          </>
        ) : (
          <>
            <RecipeDescription /> <RecipeImage />
          </>
        )}
        <RecipeIngredients />
        <RecipeSteps />
      </div>
      <div className="flex flex-col pt-8 gap-8">
        <RecipeChefNotes />
        <RecipeLinkedRecipes />
        <RecipeComments />
      </div>
    </div>
  );
}
