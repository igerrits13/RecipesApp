// Maximum linked recipes
export const MAX_LINKED_RECIPES = 3;

// Recipe form default values
export const DEFAULT_RECIPE_FORM_VALUES = {
  title: "",
  description: "",
  ingredientSections: [
    {
      sectionTitle: "",
      ingredients: [
        {
          quantity: null,
          measurement: null,
          ingredient: "",
          additionalInfo: "",
        },
      ],
    },
  ],
  stepSections: [{ sectionTitle: "", steps: [""] }],
  preptime: { hours: 0, minutes: 0 },
  cooktime: { hours: 0, minutes: 0 },
  servings: 0,
  image: null,
  removeImage: false,
  notes: "",
  linkedRecipes: [],
  source: null,
  tags: [],
  cuisines: [],
  meals: [],
  holidays: [],
  seasons: [],
  isPublished: false,
};
