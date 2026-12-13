import { z } from "zod";
import { createRecipeSchema } from "../../schemas/RecipeSchema";
import { useRecipeStore } from "../../store/RecipeStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DEFAULT_RECIPE_FORM_VALUES } from "../../constants/Recipe.Constants";
import { useEffect } from "react";
import { convertRecipeToFormData } from "../../utils/RecipeFormUtils";

// UpdateRecipeForm component outlines the form for updating a recipe.
export default function UpdateRecipeForm() {
  // Recipe store
  const { recipe } = useRecipeStore();

  // Type for the form values
  type UpdateRecipeData = z.infer<typeof createRecipeSchema>;

  // React hook form
  const methods = useForm<UpdateRecipeData>({
    defaultValues: recipe
      ? convertRecipeToFormData(recipe)
      : DEFAULT_RECIPE_FORM_VALUES,
    resolver: zodResolver(createRecipeSchema),
    mode: "onBlur",
  });

  const { reset } = methods;

  useEffect(() => {
    if (recipe) {
      reset(convertRecipeToFormData(recipe));
    }
  }, [recipe, reset]);

  console.log("UpdateRecipeForm methods:", methods.getValues());

  return <div>Test</div>;
}
