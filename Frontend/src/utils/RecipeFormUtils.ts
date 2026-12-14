import type z from "zod";
import type { Recipe } from "../types/Recipe";
import type { recipeDataSchema } from "../schemas/RecipeSchema";

// Helper function to convert recipe data into the format expected by the form
export const convertRecipeToFormData = (
  recipe: Recipe,
): z.infer<typeof recipeDataSchema> => ({
  title: recipe.title,
  description: recipe.description,

  ingredientSections: recipe.ingredientSections.map((section) => ({
    sectionTitle: section.sectionTitle,
    ingredients: section.ingredients.map((ingredient) => ({
      quantity: ingredient.quantity ? ingredient.quantity : null,
      measurement: ingredient.measurement ? ingredient.measurement._id : null,
      ingredient: ingredient.ingredient.title,
      additionalInfo: ingredient.additionalInfo
        ? ingredient.additionalInfo
        : "",
    })),
  })),

  stepSections: recipe.stepSections.map((section) => ({
    sectionTitle: section.sectionTitle,
    steps: section.steps.map((step) => step),
  })),

  preptime: {
    hours: Math.floor(recipe.preptimeSeconds / 3600),
    minutes: Math.floor((recipe.preptimeSeconds % 3600) / 60),
  },

  cooktime: {
    hours: Math.floor(recipe.cooktimeSeconds / 3600),
    minutes: Math.floor((recipe.cooktimeSeconds % 3600) / 60),
  },

  servings: recipe.servings,

  image: null,

  notes: recipe.notes,

  linkedRecipes: recipe.linkedRecipes.map((linked) => ({
    recipeId: linked.recipeId._id,
    role: linked.role,
  })),

  source: recipe.source
    ? {
        url: recipe.source.url || "",
        name: recipe.source.name,
        note: recipe.source.note || "",
      }
    : null,

  tags: recipe.tags.map((tag) => tag.title),
  cuisines: recipe.cuisines.map((cuisine) => cuisine.title),
  meals: recipe.meals.map((meal) => meal.title),
  holidays: recipe.holidays.map((holiday) => holiday.title),
  seasons: recipe.seasons.map((season) => season.title),

  isPublished: recipe.isPublished,
});
