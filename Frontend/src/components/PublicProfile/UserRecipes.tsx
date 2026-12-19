import { useUserStore } from "../../store/UserStore";
import RecipeCardTemplate from "../RecipeCardTemplate";

// UserRecipes component displays the given user's recipes they have created
export default function UserRecipes() {
  // User store
  const { publicProfile } = useUserStore();

  if (!publicProfile) return <></>;

  return (
    <div className="flex flex-col gap-2 mt-12 font-subtitle">
      Recipes shared by this chef:{" "}
      <div className="flex flex-col sm:flex-row flex-wrap gap-6">
        {publicProfile.recipes.recipeList.map((recipe) => (
          <RecipeCardTemplate
            key={recipe.slug}
            cardContents={<div>{recipe.title}</div>}
          />
        ))}
      </div>
    </div>
  );
}
