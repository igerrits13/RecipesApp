import type { JSX } from "react/jsx-runtime";
import { useUserStore } from "../../store/UserStore";

// UserInformation component displays the user's image and public information
export default function UserInformation() {
  // User store
  const { publicProfile } = useUserStore();

  if (!publicProfile) return <></>;

  // Helper function for formatting the date
  const formatDate = (
    dateInput: Date | string,
    className: string = "",
  ): JSX.Element | null => {
    const parsedDate =
      dateInput instanceof Date ? dateInput : new Date(dateInput);

    // Check if the date is valid
    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    // Format the date as M/D/YYYY (e.g., "1/17/2025")
    const datePart = new Intl.DateTimeFormat("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
    }).format(parsedDate);

    return (
      <time dateTime={parsedDate.toISOString()} className={className}>
        {datePart}
      </time>
    );
  };

  return (
    <div className="absolute flex flex-col top-4 left-4 items-center text-center z-10 max-w-1/3 sm:max-w-1/2 font-body rounded-4xl p-2 sm:p-6 bg-antique-parchment-500">
      <img
        className="rounded-full size-8 sm:size-12 md:size-14 lg:size-16 xl:size-18 2xl:size-20 object-cover mb-2"
        src={
          publicProfile
            ? publicProfile.profileImage
            : "https://api.dicebear.com/9.x/fun-emoji/svg?seed=admin1&size=64"
        }
        alt=""
      />
      <div>{publicProfile.displayName}</div>
      <div>Cooking since: {formatDate(publicProfile.createdAt)}</div>
    </div>
  );
}
