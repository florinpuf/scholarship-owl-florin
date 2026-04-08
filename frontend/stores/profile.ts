import { defineStore } from "pinia";
import { ref } from "vue";

export const useProfileStore = defineStore("profile", () => {
  const currentProfileId = ref<string | null>(null);

  // Initialize from localStorage
  if (process.client) {
    const saved = localStorage.getItem("scholarship_profile_id");
    if (saved) {
      currentProfileId.value = saved;
    }
  }

  const setProfileId = (id: string) => {
    currentProfileId.value = id;
    if (process.client) {
      localStorage.setItem("scholarship_profile_id", id);
    }
  };

  const clearProfileId = () => {
    currentProfileId.value = null;
    if (process.client) {
      localStorage.removeItem("scholarship_profile_id");
    }
  };

  return {
    currentProfileId,
    setProfileId,
    clearProfileId,
  };
});
