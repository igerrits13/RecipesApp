import { useEffect } from "react";
import { useUserStore } from "../../store/UserStore";
import { useNavigate, useParams } from "react-router-dom";
import Hero from "../Hero";

import HeroImage from "../../assets/images/heroImg.jpg";
import UserInformation from "./UserInformation";
import UserRecipes from "./UserRecipes";

// PublicProfileViewContainer component is a container for components to display the current user profile
export default function PublicProfileViewContainer() {
  // Allow navigation
  const navigate = useNavigate();

  // User store
  const {
    publicProfile,
    getPublicProfile,
    isLoadingProfile,
    loadingProfileError,
  } = useUserStore();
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

  if (!publicProfile || isLoadingProfile) return <></>;

  return (
    <div className="flex flex-col">
      <Hero
        backgroundImage={
          publicProfile.profileBackgroundImage === ""
            ? HeroImage
            : publicProfile.profileBackgroundImage
        }
        children={<UserInformation />}
      />
      {publicProfile.recipes.totalRecipes > 0 && <UserRecipes />}
    </div>
  );
}
