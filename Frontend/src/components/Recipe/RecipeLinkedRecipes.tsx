import { useRecipeStore } from "../../store/RecipeStore";
import RecipeCardTemplate from "../RecipeCardTemplate";

// RecipeLinkedRecipes component that displays linked recipes
export default function RecipeLinkedRecipes() {
  // Recipe store
  const { recipe } = useRecipeStore();

  if (!recipe || !recipe.linkedRecipes || recipe.linkedRecipes.length === 0)
    return <></>;

  return (
    <div className="flex flex-col gap-6 px-4">
      {/* Only display linked recipes if there are any for the specific role */}
      {recipe.linkedRecipes.some((recipe) => recipe.role === "component") && (
        <div className="flex flex-col gap-2 mt-6 font-subtitle">
          You may need to make a bit of this:{" "}
          <div className="flex flex-col sm:flex-row flex-wrap gap-6">
            <RecipeCardTemplate cardContents={<div>Recipe Card</div>} />
          </div>
        </div>
      )}{" "}
      {recipe.linkedRecipes.some((recipe) => recipe.role === "pairing") && (
        <div className="flex flex-col gap-2 mt-6 font-subtitle">
          Some of our favorite additionas to this meal:{" "}
          <div className="flex flex-col sm:flex-row flex-wrap gap-6">
            <RecipeCardTemplate cardContents={<div>Recipe Card</div>} />
          </div>
        </div>
      )}{" "}
      {recipe.linkedRecipes.some((recipe) => recipe.role === "variation") && (
        <div className="flex flex-col gap-2 mt-6 font-subtitle">
          Different ways to make this recipe your own:{" "}
          <div className="flex flex-col sm:flex-row flex-wrap gap-6">
            <RecipeCardTemplate cardContents={<div>Recipe Card</div>} />
          </div>
        </div>
      )}
    </div>
  );
}
