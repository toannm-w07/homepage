import { defineStore } from "pinia";
import { toRaw } from "vue";

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export const useUserStore = defineStore("user", {
  state: (): UserState => ({
    currentUser: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  }),

  getters: {
    // Get user's full name
    fullName: (state): string => {
      return state.currentUser?.name || "Guest";
    },

    // Get user's initials for avatar
    initials: (state): string => {
      if (!state.currentUser?.name) return "G";
      return state.currentUser.name
        .split(" ")
        .map((name) => name[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    },

    // Check if user has specific role (example)
    hasRole:
      (state) =>
      (role: string): boolean => {
        // This would typically check against user roles/permissions
        return state.isAuthenticated && role === "user";
      },
    getData: (state): UserState => {
      return toRaw(state);
    },
  },

  actions: {
    // Login user
    async login(email: string, password: string) {
      this.loading = true;
      this.error = null;

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock successful login
        this.currentUser = {
          id: 1,
          name: "John Doe",
          email: email,
          avatar: "https://via.placeholder.com/150",
        };
        this.isAuthenticated = true;
      } catch (error) {
        this.error = "Login failed. Please check your credentials.";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // Logout user
    logout() {
      this.currentUser = null;
      this.isAuthenticated = false;
      this.error = null;
    },

    // Update user profile
    async updateProfile(updates: Partial<User>) {
      if (!this.currentUser) return;

      this.loading = true;
      this.error = null;

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        this.currentUser = { ...this.currentUser, ...updates };
      } catch (error) {
        this.error = "Failed to update profile";
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // Clear error
    clearError() {
      this.error = null;
    },
  },
});
