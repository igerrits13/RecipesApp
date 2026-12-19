import axios from "axios";
import type { PublicProfile } from "../types/User";
import { create } from "zustand";

// Types for User data
interface UserState {
  publicProfile: PublicProfile | null;
  isLoadingProfile: boolean;
  loadingProfileError: string | null;
}

// Types of user actions
interface UserActions {
  getPublicProfile: (userSlug: string) => Promise<void>;
}

// Combine User state and actions
type UserStore = UserState & UserActions;

// Define the initial state
const initialUserState: UserState = {
  publicProfile: null,
  isLoadingProfile: false,
  loadingProfileError: null,
};

// Create the user store
export const useUserStore = create<UserStore>((set) => ({
  // Initial state
  ...initialUserState,

  // Get a user's public profile
  getPublicProfile: async (userSlug) => {
    set({
      isLoadingProfile: true,
      loadingProfileError: null,
      publicProfile: null,
    });
    try {
      const response = await axios.get(`/api/v1/users/${userSlug}`);
      set({
        publicProfile: {
          ...response.data.user,
          recipes: response.data.recipes,
        },
        isLoadingProfile: false,
        loadingProfileError: null,
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        set({
          loadingProfileError:
            error.response?.data?.message || "Failed to get profile",
          isLoadingProfile: false,
          publicProfile: null,
        });
      } else {
        set({
          loadingProfileError: "Unable to get profile. Please try again",
          isLoadingProfile: false,
          publicProfile: null,
        });
      }
      throw error;
    }
  },
}));
