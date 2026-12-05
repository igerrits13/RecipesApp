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
import type { Comment } from "../../types/Comment";
import ValidationError from "../ValidationError";

interface RecipeCommentReportModalProps {
  comment: Comment;
  setIsReportOpen: (isOpen: boolean) => void;
  isReportOpen: boolean;
}

// RecipeCommentReportModal component displays a popup allowing users to report a comment
export default function RecipeCommentReportModal({
  comment,
  setIsReportOpen,
  isReportOpen,
}: RecipeCommentReportModalProps) {
  // user and recipe store
  const { user } = useAuthStore();
  const {
    recipe,
    reportRecipeComment,
    isReportingComment,
    reportCommentError,
  } = useRecipeStore();

  // State to keep track of the report reason
  const [reportReason, setReportReason] = useState<string>("");

  if (!user || !recipe) return <></>;

  // Helper function to handle reporting a comment
  const handleReportComment = async (
    commentId: string,
    description: string,
  ) => {
    await reportRecipeComment(commentId, description);
    if (!reportCommentError) setIsReportOpen(false);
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
              Report Comment
            </DialogTitle>
            <Description className="italic font-semibold">
              {comment.authorId.displayName} - "{comment.content}"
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
                className={`w-fit rounded-full ${isReportingComment ? "bg-rosewood-300" : "bg-rosewood-500 cursor-pointer"} text-white py-1 px-3 sm:py-2 sm:px-5 hover:bg-rosewood-300`}
                onClick={() => handleReportComment(comment._id, reportReason)}
                disabled={isReportingComment}
              >
                Report
              </button>
              <button
                className={`w-fit rounded-full ${isReportingComment ? "bg-rosewood-300" : "bg-rosewood-500 cursor-pointer"} text-white py-1 px-3 sm:py-2 sm:px-5 hover:bg-rosewood-300`}
                onClick={() => setIsReportOpen(false)}
                disabled={isReportingComment}
              >
                Cancel
              </button>
            </div>
            {reportCommentError && (
              <ValidationError message={reportCommentError} />
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
