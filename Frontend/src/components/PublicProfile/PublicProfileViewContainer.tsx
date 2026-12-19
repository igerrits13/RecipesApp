import { useEffect, useState } from "react";
import { useUserStore } from "../../store/UserStore";
import { useNavigate, useParams } from "react-router-dom";

// PublicProfileViewContainer component is a container for components to display the current user profile
export default function PublicProfileViewContainer() {
  // Allow navigation
  const navigate = useNavigate();

  // User store
  const { getPublicProfile, isLoadingProfile, loadingProfileError } =
    useUserStore();
  const { userSlug } = useParams();

  useEffect(() => {
    if (userSlug) {
      getPublicProfile(userSlug);
    }
  }, [userSlug, getPublicProfile]);

  // If there is an error, navigate to the 404 page
  useEffect(() => {
    if (loadingProfileError) {
      navigate("*", { replace: true });
    }
  }, [loadingProfileError, navigate]);

  const [width, setWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  // Add an evenet listener to update the width state when the window is resized
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => setWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  if (isLoadingProfile) return <></>;

  return (
    <div className="flex flex-col">
      <div className="md:grid md:grid-cols-[1fr_4fr]">
        {width <= 768 ? <>Small screen</> : <>Big screen</>}
      </div>
      <div className="flex flex-col pt-8 gap-8"></div>
    </div>
  );
}
