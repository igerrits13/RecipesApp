import { useFieldArray, useFormContext } from "react-hook-form";
import type { RecipeFormData } from "../../types/Recipe";
import { Plus } from "lucide-react";
import ValidationError from "../ValidationError";
import UpdateRecipeStepSection from "./UpdateRecipeStepSection";

// UpdateRecipeSteps component is a wrapper for all step sections and allows for updating sections
export default function UpdateRecipeSteps() {
  // React hook form for tracking step sections
  const {
    formState: { errors },
  } = useFormContext<RecipeFormData>();

  const {
    fields: sectionFields,
    append: appendSection,
    remove: removeSection,
  } = useFieldArray({ name: "stepSections" });

  return (
    <div className="w-full h-full">
      <div className="flex flex-col w-full h-fit">
        {sectionFields.map((field, sectionIndex) => (
          <UpdateRecipeStepSection
            key={field.id}
            sectionIndex={sectionIndex}
            removeSection={removeSection}
          />
        ))}
        {/* Add section button */}
        {sectionFields.length < 5 && (
          <button
            type="button"
            className="place-items-center hover:cursor-pointer mt-4 w-full bg-gray-300 text-olive-500 hover:text-olive-400"
            onClick={() =>
              appendSection(
                { sectiontitle: "", steps: [""] },
                { shouldFocus: false },
              )
            }
          >
            <Plus className="size-6" />
          </button>
        )}
        {errors.stepSections?.message && (
          <ValidationError message={errors.stepSections.message} />
        )}
      </div>
    </div>
  );
}
