<template>
  
    <div class="max-w-2xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Your Profile</h1>

    <div class="bg-white rounded-lg shadow p-8">
      <form @submit.prevent="handleSubmit">
        <!-- Name -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="John Doe"
          />
        </div>

        <!-- Email -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="john@example.com"
          />
        </div>

        <!-- Education Level -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Current Education Level
          </label>
          <select
            v-model="form.educationLevel"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>Select an option</option>
            <option value="highSchool">High School</option>
            <option value="some-college">Some College</option>
            <option value="associate">Associate's Degree</option>
            <option value="bachelor">Bachelor's Degree</option>
            <option value="masters">Master's Degree</option>
            <option value="phd">PhD</option>
          </select>
        </div>

        <!-- GPA -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            GPA (0.0 - 4.0)
          </label>
          <input
            v-model.number="form.gpa"
            type="number"
            min="0"
            max="4.0"
            step="0.01"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="3.8"
          />
        </div>

        <!-- Test Scores -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Test Scores
          </label>
          <div class="space-y-3">
            <div v-for="(score, idx) in form.testScores" :key="idx" class="flex gap-2">
              <input
                v-model="score.type"
                type="text"
                placeholder="Test type (SAT, ACT, GRE, etc.)"
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                v-model.number="score.score"
                type="number"
                placeholder="Score"
                class="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                @click.prevent="removeTestScore(idx)"
                type="button"
                class="text-red-600 hover:text-red-800 font-medium"
              >
                Remove
              </button>
            </div>
          </div>
          <button
            @click.prevent="addTestScore"
            type="button"
            class="mt-3 px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            + Add Test Score
          </button>
        </div>

        <!-- Target Term -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Target Application Term
          </label>
          <input
            v-model="form.targetTerm"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Fall 2024, Spring 2025, etc."
          />
        </div>

        <!-- Submit Button -->
        <div class="flex gap-4">
          <button
            type="submit"
            :disabled="loading"
            class="flex-1 bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400"
          >
            {{ loading ? "Saving..." : "Save Profile" }}
          </button>
          <NuxtLink
            to="/programs"
            class="flex-1 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-center"
          >
            Browse Programs
          </NuxtLink>
        </div>
      </form>

      <!-- Success Message -->
      <div
        v-if="successMessage"
        class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700"
      >
        {{ successMessage }}
      </div>

      <!-- Error Message -->
      <div
        v-if="errorMessage"
        class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700"
      >
        {{ errorMessage }}
      </div>
    </div>
  </div>
  
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useProfileStore } from "~/stores/profile";
import { useApi } from "~/composables/useApi";

const api = useApi();
const router = useRouter();
const profileStore = useProfileStore();

const form = ref({
  name: "",
  email: "",
  educationLevel: "",
  gpa: 3.5,
  testScores: [{ type: "", score: 0 }],
  targetTerm: "Fall 2024",
});

const loading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// Fetch existing profile if editing
const { data: existingProfile, pending } = await useAsyncData(
  "profile",
  async () => {
    if (profileStore.currentProfileId) {
      try {
        const response = await api.getProfile(profileStore.currentProfileId);
        return response.data;
      } catch (error) {
        console.error("Failed to fetch profile", error);
        return null;
      }
    }
    return null;
  }
);

// Pre-fill form when profile is loaded
watch(
  existingProfile,
  (profile) => {
    if (profile) {
      form.value = {
        name: profile.name || "",
        email: profile.email || "",
        educationLevel: profile.educationLevel || "",
        gpa: profile.gpa || 3.5,
        testScores: profile.testScores || [{ type: "", score: 0 }],
        targetTerm: profile.targetTerm || "Fall 2024",
      };
    }
  },
  { immediate: true }
);

const addTestScore = () => {
  form.value.testScores.push({ type: "", score: 0 });
};

const removeTestScore = (idx: number) => {
  form.value.testScores.splice(idx, 1);
};

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = "";
  successMessage.value = "";

  try {
    const response = await api.createProfile({
      name: form.value.name,
      email: form.value.email,
      educationLevel: form.value.educationLevel,
      gpa: form.value.gpa,
      testScores: form.value.testScores.filter((s) => s.type && s.score),
      targetTerm: form.value.targetTerm,
    });

    successMessage.value = "Profile created successfully!";
    
    // Store profile ID and redirect
    profileStore.setProfileId(response.data.id);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.error || "Failed to save profile. Please try again.";
  } finally {
    loading.value = false;
  }
};
</script>
