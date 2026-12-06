import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useAuthStore } from "../../store/AuthStore";
import type { Comment } from "../../types/Comment";
import { useRecipeStore } from "../../store/RecipeStore";
import { useState } from "react";
import ValidationError from "../ValidationError";

interface RecipeCommentVoteProps {
  comment: Comment;
}

// RecipeCommentVote component allows users to upvote or downvote a comment
export default function RecipeCommentVote({ comment }: RecipeCommentVoteProps) {
  // User and recipe store
  const { user } = useAuthStore();
  const { upvoteComment, downvoteComment, voteCommentError, isLoadingVote } =
    useRecipeStore();

  // State to keep track of the user's vote on the comment
  const [commentVote, setCommentVote] = useState(comment.userVote);

  // Check if the user is the author of the comment
  const isAuthor = user?.slug === comment.authorId.slug;

  return (
    <>
      {user && (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2 items-center">
            {!isAuthor && (
              <>
                <button
                  className={`text-rosewood-300 ${isLoadingVote ? "" : "hover:cursor-pointer hover:text-rosewood-500"}`}
                  disabled={isLoadingVote}
                  onClick={async () => {
                    try {
                      await upvoteComment(comment._id);
                      setCommentVote(
                        commentVote === "upvote" ? null : "upvote",
                      );
                    } catch {
                      // Store already handles the API error.
                    }
                  }}
                >
                  <ThumbsUp
                    className={`size-4 lg:size-6 max-w-none ${commentVote === "upvote" ? "fill-rosewood-500 text-rosewood-500" : ""}`}
                  />
                </button>
                <button
                  className={`text-rosewood-300 ${isLoadingVote ? "" : "hover:cursor-pointer hover:text-rosewood-500"}`}
                  disabled={isLoadingVote}
                  onClick={async () => {
                    try {
                      await downvoteComment(comment._id);
                      setCommentVote(
                        commentVote === "downvote" ? null : "downvote",
                      );
                    } catch {
                      // Store already handles the API error.
                    }
                  }}
                >
                  <ThumbsDown
                    className={`size-4 lg:size-6 max-w-none ${commentVote === "downvote" ? "fill-rosewood-500 text-rosewood-500" : ""}`}
                  />
                </button>
              </>
            )}
          </div>
          {voteCommentError && <ValidationError message={voteCommentError} />}
        </div>
      )}
    </>
  );
}
