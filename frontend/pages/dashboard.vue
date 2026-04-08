<template>
  
    <div class="max-w-5xl mx-auto">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
        <NuxtLink
          to="/programs"
          class="px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          ← Back to Programs
        </NuxtLink>
      </div>

      <div v-if="!profile" class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
        <p class="text-yellow-700">
          No profile selected.
          <NuxtLink to="/profile" class="font-semibold underline">Create a profile</NuxtLink>
          to get started.
        </p>
      </div>

      <div v-else>
        <!-- Profile Card -->
        <div class="bg-white rounded-lg shadow p-8 mb-8">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">{{ profile.name }}</h2>
              <p class="text-gray-600">{{ profile.email }}</p>
            </div>
            <NuxtLink
              to="/profile"
              class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Edit Profile
            </NuxtLink>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <p class="text-sm font-medium text-gray-600">GPA</p>
              <p class="text-lg font-semibold text-gray-900">{{ profile.gpa }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-600">Education Level</p>
              <p class="text-lg font-semibold text-gray-900">{{ educationLabel(profile.educationLevel) }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-600">Target Term</p>
              <p class="text-lg font-semibold text-gray-900">{{ profile.targetTerm }}</p>
            </div>
            <div v-if="profile.testScores?.length">
              <p class="text-sm font-medium text-gray-600">Test Scores</p>
              <p class="text-sm text-gray-900">
                <span v-for="(score, idx) in profile.testScores" :key="idx">
                  {{ score.type }}: {{ score.score }}
                  <span v-if="idx < profile.testScores.length - 1">, </span>
                </span>
              </p>
            </div>
          </div>
        </div>

        <!-- Programs Section -->
        <div>
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-2xl font-bold text-gray-900">Your Application Programs</h3>
            <NuxtLink
              to="/programs"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Browse More Programs
            </NuxtLink>
          </div>

          <div v-if="loading" class="text-center py-12">
            <p class="text-gray-600">Loading programs...</p>
          </div>

          <div v-else-if="programs.length === 0" class="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p class="text-gray-600 mb-4">No programs yet. Browse our program catalog to get started.</p>
            <NuxtLink
              to="/programs"
              class="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              View Programs
            </NuxtLink>
          </div>

          <div v-else class="grid md:grid-cols-2 gap-6">
            <div v-for="program in programs" :key="program.id" class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">{{ program.name }}</h4>
                <p class="text-gray-600 text-sm mb-4">{{ program.degree }}</p>

                <div v-if="programReadiness[program.id]" class="space-y-2 mb-4">
                  <div class="flex justify-between items-center">
                    <span class="text-sm font-medium text-gray-700">Application Readiness</span>
                    <span class="text-sm font-bold text-indigo-600">{{ programReadiness[program.id].readinessScore }}%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div
                      class="bg-indigo-600 h-2 rounded-full transition"
                      :style="{ width: `${programReadiness[program.id].readinessScore}%` }"
                    ></div>
                  </div>
                  <p class="text-xs text-gray-600">
                    {{ programReadiness[program.id].completedRequirements }} of {{ programReadiness[program.id].totalRequirements }} items
                  </p>
                </div>

                <div class="space-y-2 mb-4 text-sm text-gray-600">
                  <p v-if="program.applicationDeadline">
                    <span class="font-medium">Deadline:</span> {{ formatDate(program.applicationDeadline) }}
                  </p>
                  <p v-if="program.tuition">
                    <span class="font-medium">Tuition:</span> ${{ program.tuition?.toLocaleString() }}/year
                  </p>
                </div>

                <NuxtLink
                  :to="`/program/${program.id}?profile=${profile.id}`"
                  class="block text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  View Checklist
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useProfileStore } from "~/stores/profile";
import { useApi } from "~/composables/useApi";

const api = useApi();
const profileStore = useProfileStore();
const loading = ref(true);
const programs = ref<any[]>([]);
const programReadiness = ref<Record<string, any>>({});

const educationLabel = (level: string) => {
  const labels: Record<string, string> = {
    "highSchool": "High School",
    "some-college": "Some College",
    "associate": "Associate's Degree",
    "bachelor": "Bachelor's Degree",
    "masters": "Master's Degree",
    "phd": "PhD",
  };
  return labels[level] || level;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Fetch profile from API using profile ID from store
const { data: profile, pending: profilePending } = await useAsyncData(
  "dashboardProfile",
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

// Fetch readiness info when profile is loaded
watch(
  profile,
  async (currentProfile) => {
    loading.value = true;
    try {
      if (!currentProfile) {
        loading.value = false;
        return;
      }

      const programsRes = await api.listPrograms();
      programs.value = programsRes.data.programs;

      // Load readiness for each program
      for (const program of programs.value) {
        try {
          const readinessRes = await api.getReadiness(currentProfile.id, program.id);
          programReadiness.value[program.id] = readinessRes.data;
        } catch (err) {
          console.error(`Failed to load readiness for program ${program.id}`, err);
        }
      }
    } catch (err) {
      console.error("Failed to load programs", err);
    } finally {
      loading.value = false;
    }
  },
  { immediate: true }
);
</script>
