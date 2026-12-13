import { useEffect } from "react";
import { useRecipeStore } from "../store/RecipeStore";
import { useNavigate, useParams } from "react-router-dom";
import SecondaryNavBar from "../components/SecondaryNavBar";
import UpdateRecipeForm from "../components/UpdateRecipe/UpdateRecipeForm";
import Footer from "../components/Footer";

// UpdateRecipeView component that allows users to update their own existing recipe
export default function UpdateRecipeView() {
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

  if (isLoadingRecipe) return <div>Loading...</div>;

  // If there is an error, navigate to the 404 page
  if (getRecipeError) {
    navigate("*");
  }

  // return <div>Update your recipe {recipe?.title} here</div>;

  return (
    <div className="flex flex-col text-base px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-12 mx-auto gap-4 min-h-screen">
      <SecondaryNavBar />
      <UpdateRecipeForm />
      <Footer />
    </div>
  );
}
