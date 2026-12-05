import { Link } from "react-router-dom";
import type { Comment } from "../../types/Comment";
import { useAuthStore } from "../../store/AuthStore";
import RecipeCommentReply from "./RecipeCommentReply";
import type { JSX } from "react/jsx-runtime";
import { useState } from "react";
import RecipeCreateComment from "./RecipeCreateComment";
import RecipeCommentDropdown from "./RecipeCommentDropdown";
import RecipeCommentUpdate from "./RecipeCommentUpdate";
import RecipeCommentVote from "./RecipeCommentVote";

interface RecipeCommentSectionProps {
  comment: Comment;
  index: number;
  maxIndex: number;
  handleReportComment: (comment: Comment) => void;
}

// RecipeCommentSection component displays a single comment with its replies
export default function RecipeCommentSection({
  comment,
  index,
  maxIndex,
  handleReportComment,
}: RecipeCommentSectionProps) {
  // User store
  const { user } = useAuthStore();

  // State to keep track of if the user is replying to, or editing the comment, and if the original comment should be shown
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);

  if (!comment) return <></>;

  const commentVotes = comment.aggregateVote;

  // Helper function for formatting the date
  const formatDate = (
    dateInput: Date | string,
    use12Hour: boolean = false,
    separator: string = " at ",
    timeZone: string = "UTC",
    className: string = "",
  ): JSX.Element | null => {
    const parsedDate =
      dateInput instanceof Date ? dateInput : new Date(dateInput);

    // Check if the date is valid
    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    // Format the date
    const datePart = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone,
    })
      .format(parsedDate)
      .replace(/ (\d{4})$/, ", $1");

    const timePart = new Intl.DateTimeFormat(use12Hour ? "en-US" : "en-GB", {
      hour: use12Hour ? "numeric" : "2-digit",
      minute: "2-digit",
      hour12: use12Hour,
      timeZone,
    }).format(parsedDate);

    return (
      <time dateTime={parsedDate.toISOString()} className={className}>
        {`${datePart}${separator}${timePart}`}
      </time>
    );
  };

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
                  {comment.isEdited && (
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
                  )}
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
          {comment.isEdited && showOriginal ? (
            <div className="italic text-ink-black-300">
              {comment.originalContent?.trim()}
            </div>
          ) : (
            comment.content.trim()
          )}
          {/* Like and reply */}
          <div className="flex justify-between gap-2 items-center w-full">
            <RecipeCommentVote comment={comment} />
            {user && !isReplying && (
              <button
                className="text-sage-olive-500 underline hover:text-sage-olive-300 hover:cursor-pointer ps-1 w-fit"
                onClick={() => setIsReplying(true)}
              >
                Reply
              </button>
            )}
          </div>
          {/* Create comment reply */}
          {user && isReplying && (
            <RecipeCreateComment
              setIsWritingComment={setIsReplying}
              parentCommentId={comment._id}
            />
          )}
        </>
      )}
      {/* Comment replies */}
      <div className="ms-12 px-2 border-l-3 border-rosewood-500">
        {comment.replies.map((reply) => (
          <RecipeCommentReply
            key={reply._id}
            comment={reply}
            parentComment={comment}
            formatDate={formatDate}
            handleReportComment={handleReportComment}
          />
        ))}
      </div>
      {index !== maxIndex && (
        <hr className="w-full border-2 border-rosewood-500" />
      )}
    </div>
  );
}
