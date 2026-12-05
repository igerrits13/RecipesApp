import { Link } from "react-router-dom";
import type { Comment } from "../../types/Comment";
import { useAuthStore } from "../../store/AuthStore";
import type { JSX } from "react/jsx-runtime";
import RecipeCommentDropdown from "./RecipeCommentDropdown";
import { useState } from "react";
import RecipeCommentUpdate from "./RecipeCommentUpdate";
import RecipeCommentVote from "./RecipeCommentVote";

type RecipeCommentReplyProps = {
  comment: Comment;
  parentComment: Comment;
  formatDate: (
    dateInput: Date | string,
    use12Hour?: boolean,
    separator?: string,
    timeZone?: string,
    className?: string,
  ) => JSX.Element | null;
  handleReportComment: (comment: Comment) => void;
};

// RecipeCommentReply component displays replies to a comment
export default function RecipeCommentReply({
  comment,
  parentComment,
  formatDate,
  handleReportComment,
}: RecipeCommentReplyProps) {
  // User store
  const { user } = useAuthStore();

  // State to keep track of if the user is replying to, or editing the comment, and if the original comment should be shown
  const [isEditing, setIsEditing] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);

  if (!comment) return <></>;

  const commentVotes = comment.aggregateVote;

  return (
    <div className="flex flex-col gap-2 py-4">
      {isEditing ? (
        <RecipeCommentUpdate
          setIsEditing={setIsEditing}
          commentId={comment._id}
        />
      ) : (
        <>
          {" "}
          <div className="flex justify-between w-full">
            {/* Author and date */}
            <div className="flex gap-2 items-center">
              <img
                className="rounded-full size-8 sm:size-10 md:size-12 lg:size-14 xl:size-16 2xl:size-18 object-cover"
                src={comment.authorId.profileImage}
                alt="Profile Image"
              />
              <div className="flex flex-col">
                <Link
                  className="text-sage-olive-500 underline hover:text-sage-olive-300 ps-1 w-fit"
                  to={`/profile/${comment.authorId.slug}`}
                >
                  {comment.authorId.displayName}
                </Link>
                <div className="flex text-xs text-ink-black-300">
                  {formatDate(comment.createdAt)}{" "}
                  <button
                    className="text-sage-olive-500 underline hover:text-sage-olive-300 hover:cursor-pointer ps-1 w-fit"
                    onClick={() => setShowOriginal(!showOriginal)}
                  >
                    {comment.isEdited
                      ? showOriginal
                        ? "Show Updated"
                        : "edited"
                      : ""}
                  </button>
                </div>
              </div>
            </div>
            {/* Like counter and dropdown */}
            <div className="flex gap-2 items-center">
              <div
                className={`p-2 ${commentVotes > 0 ? "text-sage-olive-500" : commentVotes === 0 ? "" : "text-rosewood-500"}`}
              >
                {commentVotes > 0 ? "+" : ""}
                {commentVotes}
              </div>
              {user && (
                <RecipeCommentDropdown
                  comment={comment}
                  commentAuthorSlug={comment.authorId.slug}
                  setIsEditing={setIsEditing}
                  handleReportComment={handleReportComment}
                />
              )}
            </div>
          </div>
          <div className="flex gap-2items-center">
            <Link
              className="text-sage-olive-500 underline hover:text-sage-olive-300 hover:cursor-pointer ps-1 pe-2 w-fit"
              to={`/profile/${parentComment.authorId.slug}`}
            >
              @{parentComment.authorId.displayName}
            </Link>{" "}
            {comment.isEdited && showOriginal ? (
              <div className="italic text-ink-black-300">
                {comment.originalContent?.trim()}
              </div>
            ) : (
              comment.content.trim()
            )}
          </div>
          {/* Like buttons */}
          <div className="flex justify-between gap-2 items-center w-full">
            <RecipeCommentVote comment={comment} />
          </div>
        </>
      )}
    </div>
  );
}
