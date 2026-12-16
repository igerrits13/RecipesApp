import { z } from "zod";
import { recipeDataSchema } from "../../schemas/RecipeSchema";
import { useRecipeStore } from "../../store/RecipeStore";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DEFAULT_RECIPE_FORM_VALUES } from "../../constants/Recipe.Constants";
import { useEffect, useState } from "react";
import { convertRecipeToFormData } from "../../utils/RecipeFormUtils";
import UpdateRecipeTitle from "./UpdateRecipeTitle";
import UpdateRecipeDescription from "./UpdateRecipeDescription";
import UpdateRecipeImage from "./UpdateRecipeImage";
import { compressRecipeImage } from "../../utils/ImageHelpers";
import UpdateRecipeIngredients from "./UpdateRecipeIngredients";
import UpdateRecipeSteps from "./UpdateRecipeSteps";
import UpdateRecipeChefNotes from "./UpdateRecipeChefNotes";
import UpdateRecipeLinkedRecipes from "./UpdateRecipeLinkedRecipes";
import UpdateRecipeMetadata from "./UpdateRecipeMetadata";
import ValidationError from "../ValidationError";
import { useNavigate } from "react-router-dom";

// UpdateRecipeForm component outlines the form for updating a recipe.
export default function UpdateRecipeForm() {
  // Allow navigation
  const navigate = useNavigate();

  // Recipe store
  const { recipe, updateRecipe, createRecipeError } = useRecipeStore();

  // Type for the form values
  type UpdateRecipeData = z.infer<typeof recipeDataSchema>;

  // React hook form
  const methods = useForm<UpdateRecipeData>({
    defaultValues: recipe
      ? convertRecipeToFormData(recipe)
      : DEFAULT_RECIPE_FORM_VALUES,
    resolver: zodResolver(recipeDataSchema),
    mode: "onBlur",
  });

  const { reset } = methods;

  // Reset the form values when the recipe changes
  useEffect(() => {
    if (recipe) {
      reset(convertRecipeToFormData(recipe));
    }
  }, [recipe, reset]);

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
  });

  if (!recipe) return <></>;

  // Function to handle form submission
  const onSubmit: SubmitHandler<UpdateRecipeData> = async (data) => {
    try {
      // Convert all data into a formData object to send to the backend
      const formData = new FormData();

      formData.append("title", data.title);

      // Add the source if one is provided
      if (data.source) {
        formData.append("source", JSON.stringify(data.source));
      }

      formData.append("isPublished", data.isPublished.toString());

      formData.append("description", data.description);

      // Convert preptime and cooktime to seconds
      const preptimeSeconds =
        data.preptime.hours * 3600 + data.preptime.minutes * 60;
      formData.append("preptimeSeconds", preptimeSeconds.toString());
      const cooktimeSeconds =
        data.cooktime.hours * 3600 + data.cooktime.minutes * 60;
      formData.append("cooktimeSeconds", cooktimeSeconds.toString());

      formData.append("servings", data.servings.toString());

      // Add the image if one is provided
      if (data.image) {
        const compressedImage = await compressRecipeImage(data.image);

        formData.append("image", compressedImage);
      }

      formData.append("removeImage", String(data.removeImage));

      // Convert the ingredient sections into a JSON string and add it to the formData object
      formData.append(
        "ingredientSections",
        JSON.stringify(data.ingredientSections),
      );

      // Convert the step sections into a JSON string and add it to the formData object
      formData.append("stepSections", JSON.stringify(data.stepSections));

      // Add the notes if one is provided
      if (data.notes) {
        formData.append("notes", data.notes);
      }

      // Add linked recipes if provided
      if (data.linkedRecipes.length > 0) {
        formData.append("linkedRecipes", JSON.stringify(data.linkedRecipes));
      }

      // Add additional metadata if provided
      if (data.tags.length > 0) {
        formData.append("tags", JSON.stringify(data.tags));
      }
      if (data.cuisines.length > 0) {
        formData.append("cuisines", JSON.stringify(data.cuisines));
      }
      if (data.meals.length > 0) {
        formData.append("meals", JSON.stringify(data.meals));
      }
      if (data.holidays.length > 0) {
        formData.append("holidays", JSON.stringify(data.holidays));
      }
      if (data.seasons.length > 0) {
        formData.append("seasons", JSON.stringify(data.seasons));
      }

      const newSlug = await updateRecipe(formData, recipe.slug);

      navigate(`/recipe/${newSlug}`);
    } catch {
      // Error is handled in the recipe store and displayed to the user
    }
  };

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="md:grid md:grid-cols-[1fr_4fr]">
          <UpdateRecipeTitle width={width} />
          {width <= 768 ? (
            <>
              <UpdateRecipeImage /> <UpdateRecipeDescription />
            </>
          ) : (
            <>
              <UpdateRecipeDescription /> <UpdateRecipeImage />
            </>
          )}
          <UpdateRecipeIngredients />
          <UpdateRecipeSteps />
        </div>
        <div className="flex flex-col pt-8 gap-8">
          <UpdateRecipeChefNotes />
          <UpdateRecipeLinkedRecipes />
          <UpdateRecipeMetadata />
        </div>
        <div className="flex justify-center">
          {createRecipeError && <ValidationError message={createRecipeError} />}
        </div>
        <button
          className={`place-self-center w-1/2 sm:w-1/3 lg:w-1/4 2xl:w-1/6 mt-4 text-center rounded-full ${methods.formState.isSubmitting ? "bg-rosewood-300" : "bg-rosewood-500"} text-white py-1 px-3 sm:py-2 sm:px-5 cursor-pointer hover:bg-rosewood-300`}
          type="submit"
          disabled={methods.formState.isSubmitting}
        >
          {methods.formState.isSubmitting ? "Updating..." : "Update Recipe"}
        </button>
      </form>
    </FormProvider>
  );
}
