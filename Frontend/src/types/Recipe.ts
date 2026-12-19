import type { Ingredient } from "./Ingredient";
import type { Measurement } from "./Measurement";
import type { Tag } from "./Tag";
import type { Cuisine } from "./Cuisine";
import type { Meal } from "./Meal";
import type { Holiday } from "./Holiday";
import type { Season } from "./Season";
import type { Comment } from "./Comment";

// Interface for recipe
export interface Recipe {
  _id: string;
  title: string;
  slug: string;
  description: string;
  ingredientSections: IngredientSection[];
  stepSections: StepSection[];
  preptimeSeconds: number;
  cooktimeSeconds: number;
  servings: number;
  image: Image | null;
  notes: string;
  linkedRecipes: {
    _id: string;
    recipeId: LinkedRecipe;
    role: "component" | "pairing" | "variation";
  }[];
  author: Author;
  source: Source | null;
  tags: Tag[];
  cuisines: Cuisine[];
  meals: Meal[];
  holidays: Holiday[];
  seasons: Season[];
  aggregateRating: number;
  ratingCount: number;
  totalRating: number;
  reportCount: number;
  isDeleted: boolean;
  deletedAt: Date;
  isPublished: boolean;
  isApproved: boolean;
  comments?: {
    comments: Comment[];
    currentPage: number;
    totalComments: number;
    totalPages: number;
    limit: number;
  };
  userInteractions: {
    userNote: UserNote | null;
    userRating: UserRating | null;
    isFavorited: boolean;
  };
}

// Interface for creating a recipe
export interface RecipeFormData {
  title: string;
  description: string;
  ingredientSections: IngredientSectionFormData[];
  stepSections: StepSectionFormData[];
  preptime: { hours: number; minutes: number };
  cooktime: { hours: number; minutes: number };
  servings: number;
  image: File | null;
  removeImage: boolean;
  notes: string;
  linkedRecipes: {
    recipeId: string;
    role: "component" | "pairing" | "variation";
  }[];
  source: Source | null;
  tags: string[];
  cuisines: string[];
  meals: string[];
  holidays: string[];
  seasons: string[];
  isPublished: boolean;
}

// Interface for displaying a recipe preview
export interface RecipePreview {
  title: string;
  slug: string;
  description: string;
  image: string;
  preptime: { hours: number; minutes: number };
  cooktime: { hours: number; minutes: number };
  aggregateRating: number;
  ratingCount: number;
  author: Author;
  userInteractions: {
    isFavorited: boolean;
  };
  containsAllergen: boolean;
  isPublished: boolean;
  isApproved: boolean;
}

// Interface for ingredient section
export interface IngredientSection {
  _id: string;
  sectionTitle: string;
  ingredients: RecipeIngredient[];
}

// Interface for recipe ingredient
export interface RecipeIngredient {
  quantity: string | null;
  measurement: Measurement | null;
  ingredient: Ingredient;
  additionalInfo: string | null;
}

// Interface for the recipe source
export interface Source {
  url?: string;
  name: string;
  note?: string;
}

// Interface for a recipe image
export interface Image {
  imageURL: string;
  isApproved: boolean;
}

// Interface for creating an ingredient section
export interface IngredientSectionFormData {
  sectionTitle: string;
  ingredients: CreateRecipeIngredientData[];
}

// Interface for creating a recipe ingredient
export interface CreateRecipeIngredientData {
  quantity?: string | null;
  measurement?: string | null;
  ingredient: string;
  additionalInfo?: string | null;
}

// Interface for step section
export interface StepSection {
  _id: string;
  sectionTitle: string;
  steps: string[];
}

// Interface for creating a step section
export interface StepSectionFormData {
  sectionTitle: string;
  steps: string[];
}

// Interface for a linked recipe
export interface LinkedRecipe {
  _id: string;
  title: string;
  slug: string;
  description: string;
  preptimeSeconds: number;
  cooktimeSeconds: number;
  image: string;
  author: Author;
  aggregateRating: number;
  ratingCount: number;
  isDeleted: boolean;
  isPublished: boolean;
  isApproved: boolean;
}

// Interface for a user rating
export interface UserRating {
  _id: string;
  rating: number;
}

// Interface for a user note
export interface UserNote {
  _id: string;
  content: string;
}

// Interface for a recipe author
export interface Author {
  _id: string;
  slug: string;
  displayName: string;
  profileImage: string;
}
