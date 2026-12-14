import UpdateRecipeMetadataSection from "./UpdateRecipeMetadataSection";

// UpdateRecipeMetadata component is a wrapper for all metadata sections and allows for updating sections
export default function UpdateRecipeMetadata() {
  return (
    <div className="p-4">
      Get more eyes on your recipe!
      <div className="grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] gap-6 py-4">
        <UpdateRecipeMetadataSection
          metadataName="tags"
          displayName="Tags"
          maxItems={10}
        />
        <UpdateRecipeMetadataSection
          metadataName="cuisines"
          displayName="Cuisines"
          maxItems={3}
        />
        <UpdateRecipeMetadataSection
          metadataName="meals"
          displayName="Meals"
          maxItems={3}
        />
        <UpdateRecipeMetadataSection
          metadataName="holidays"
          displayName="Holidays"
          maxItems={3}
        />
        <UpdateRecipeMetadataSection
          metadataName="seasons"
          displayName="Seasons"
          maxItems={3}
        />
      </div>
    </div>
  );
}
