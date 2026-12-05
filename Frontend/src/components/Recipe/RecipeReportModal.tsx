import {
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useAuthStore } from "../../store/AuthStore";
import { useRecipeStore } from "../../store/RecipeStore";
import { useState } from "react";
import ValidationError from "../ValidationError";

interface RecipeReportModalProps {
  setIsReportOpen: (isOpen: boolean) => void;
  isReportOpen: boolean;
}

// RecipeReportModal component displays a popup allowing users to report a recipe
export default function RecipeReportModal({
  setIsReportOpen,
  isReportOpen,
}: RecipeReportModalProps) {
  // user and recipe store
  const { user } = useAuthStore();
  const { recipe, reportRecipe, isReportingRecipe, reportRecipeError } =
    useRecipeStore();

  // State to keep track of the report reason
  const [reportReason, setReportReason] = useState<string>("");

  if (!user || !recipe) return <></>;

  // Helper function to handle reporting a recipe
  const handleReportRecipe = async (recipeId: string, description: string) => {
    await reportRecipe(recipeId, description);
    setIsReportOpen(false);
  };

  return (
    <>
      <Dialog
        open={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        className="relative z-50"
      >
        {/* The backdrop, rendered as a fixed sibling to the panel container */}
        <DialogBackdrop className="fixed inset-0 bg-black/30" />
        {/* Full-screen container to center the panel */}
        <div className="fixed inset-0 flex w-screen items-center justify-center text-ink-black-500 overflow-hidden p-4">
          {/* The actual dialog panel  */}
          <DialogPanel className="w-full md:w-3/4 lg:w-1/2 space-y-4 rounded-xl border-2 border-rosewood-500 bg-antique-parchment-500 py-4 px-8">
            <DialogTitle className="font-bold text-center">
              Report Recipe
            </DialogTitle>
            <Description className="italic font-semibold">
              {recipe.title} - {recipe.author.displayName}
            </Description>
            <textarea
              className="w-full rounded-md border-2 border-rosewood-500 p-2"
              placeholder="Reason for reporting..."
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              maxLength={500}
            />
            <div className="flex justify-between w-full">
              <button
                className={`w-fit rounded-full ${isReportingRecipe ? "bg-rosewood-300" : "bg-rosewood-500 cursor-pointer"} text-white py-1 px-3 sm:py-2 sm:px-5 hover:bg-rosewood-300`}
                onClick={() => handleReportRecipe(recipe._id, reportReason)}
                disabled={isReportingRecipe}
              >
                Report
              </button>
              <button
                className={`w-fit rounded-full ${isReportingRecipe ? "bg-rosewood-300" : "bg-rosewood-500 cursor-pointer"} text-white py-1 px-3 sm:py-2 sm:px-5 hover:bg-rosewood-300`}
                onClick={() => setIsReportOpen(false)}
                disabled={isReportingRecipe}
              >
                Cancel
              </button>
            </div>
            {reportRecipeError && (
              <ValidationError message={reportRecipeError} />
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
