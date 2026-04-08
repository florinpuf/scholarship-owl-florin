<template>
  
    <div>
      <!-- Navigation -->
      <NuxtLink to="/programs" class="text-indigo-600 hover:text-indigo-700 font-semibold mb-6 inline-block">
      ← Back to Programs
    </NuxtLink>

    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading program details...</p>
    </div>

    <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 mb-6">
      {{ error }}
    </div>

    <div v-if="!loading && program">
      <!-- Program Header -->
      <div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-lg p-8 text-white mb-8">
        <span class="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold mb-4">
          {{ formatDegreeType(program.degreeType) }}
        </span>
        <h1 class="text-4xl font-bold mb-2">{{ program.name }}</h1>
        <p class="text-indigo-100 mb-4">{{ program.school }}</p>
        <p class="mb-6">{{ program.description }}</p>
        <p class="text-indigo-100">
          <strong>Application Deadline:</strong> {{ formatDate(program.applicationDeadline) }}
        </p>
      </div>

      <!-- Profile Selection -->
      <div v-if="!selectedProfile" class="bg-white rounded-lg shadow p-8 mb-8">
        <h2 class="text-2xl font-bold mb-4">Select Your Profile</h2>
        <div class="space-y-3">
          <div
            v-for="profile in profiles"
            :key="profile.id"
            class="border border-gray-300 rounded-lg p-4 cursor-pointer hover:border-indigo-600 hover:bg-indigo-50 transition"
            @click="selectProfile(profile)"
          >
            <div class="flex justify-between items-start">
              <div>
                <h3 class="font-semibold text-gray-900">{{ profile.name }}</h3>
                <p class="text-sm text-gray-600">{{ profile.email }}</p>
              </div>
              <span class="text-sm text-gray-500">GPA: {{ profile.gpa }}</span>
            </div>
          </div>
        </div>
        <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p class="text-blue-700">
            Don't have a profile? 
            <NuxtLink to="/profile" class="font-semibold hover:underline">Create one here</NuxtLink>
          </p>
        </div>
      </div>

      <!-- Dashboard -->
      <div v-if="selectedProfile && readiness">
        <!-- Readiness Score -->
        <div class="grid md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-lg shadow p-6">
            <p class="text-gray-600 text-sm mb-2">Readiness Score</p>
            <div class="flex items-end justify-between">
              <div>
                <p class="text-4xl font-bold text-indigo-600">{{ readiness.readinessScore }}%</p>
              </div>
              <svg class="w-12 h-12 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow p-6">
            <p class="text-gray-600 text-sm mb-2">Progress</p>
            <p class="text-4xl font-bold text-indigo-600">{{ readiness.completedRequirements }}/{{ readiness.totalRequirements }}</p>
            <p class="text-sm text-gray-600 mt-2">Requirements completed</p>
          </div>

          <div class="bg-white rounded-lg shadow p-6">
            <p class="text-gray-600 text-sm mb-2">Missing Items</p>
            <p class="text-4xl font-bold" :class="readiness.missingRequirements.length === 0 ? 'text-green-600' : 'text-red-600'">
              {{ readiness.missingRequirements.length }}
            </p>
            <p class="text-sm text-gray-600 mt-2">Required items</p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="bg-white rounded-lg shadow mb-8">
          <div class="flex border-b border-gray-200">
            <button
              @click="activeTab = 'checklist'"
              :class="activeTab === 'checklist' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-600'"
              class="flex-1 px-6 py-4 font-semibold transition"
            >
              Checklist
            </button>
            <button
              @click="activeTab = 'timeline'"
              :class="activeTab === 'timeline' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-600'"
              class="flex-1 px-6 py-4 font-semibold transition"
            >
              Timeline
            </button>
          </div>

          <!-- Checklist Tab -->
          <div v-if="activeTab === 'checklist'" class="p-6">
            <div v-if="readiness.missingRequirements.length > 0" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <h3 class="font-semibold text-red-700 mb-2">Missing Requirements</h3>
              <ul class="space-y-1">
                <li v-for="req in readiness.missingRequirements" :key="req.id" class="text-sm text-red-600">
                  • {{ req.title }}
                </li>
              </ul>
            </div>

            <div class="space-y-4">
              <div
                v-for="req in program.requirements"
                :key="req.id"
                class="border border-gray-200 rounded-lg p-4"
              >
                <div class="flex items-start justify-between mb-3">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ req.title }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ req.description }}</p>
                  </div>
                  <input
                    type="checkbox"
                    :checked="getItemStatus(req.id) === 'completed'"
                    @change="handleChecklistChange(req.id, $event)"
                    class="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                </div>
                <div class="flex justify-between items-center text-sm">
                  <span :class="getDueDateClass(req.id)" class="font-medium">
                    Due: {{ getDueDate(req.id) }}
                  </span>
                  <span v-if="req.required" class="text-red-600 font-semibold">Required</span>
                  <span v-else class="text-gray-500">Optional</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Timeline Tab -->
          <div v-if="activeTab === 'timeline'" class="p-6">
            <div class="space-y-4">
              <div
                v-for="event in readiness.nextMilestones"
                :key="event.id"
                class="flex items-center gap-4 pb-4 border-b border-gray-200 last:border-b-0"
              >
                <div
                  :class="{
                    'bg-green-100': event.status === 'completed',
                    'bg-blue-100': event.status === 'upcoming',
                    'bg-yellow-100': event.status === 'due-soon',
                    'bg-red-100': event.status === 'overdue',
                  }"
                  class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                >
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      :class="{
                        'text-green-600': event.status === 'completed',
                        'text-blue-600': event.status === 'upcoming',
                        'text-yellow-600': event.status === 'due-soon',
                        'text-red-600': event.status === 'overdue',
                      }"
                      fill-rule="evenodd"
                      d="M6 2a1 1 0 00-1 1v2H4a2 2 0 00-2 2v2h16V7a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v2H7V3a1 1 0 00-1-1zm0 5a2 2 0 012-2h8a2 2 0 012 2v9a2 2 0 01-2 2H8a2 2 0 01-2-2V7z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-semibold text-gray-900">{{ event.title }}</p>
                  <p class="text-sm text-gray-600">{{ formatDate(event.date) }}</p>
                </div>
                <span
                  :class="{
                    'text-green-600 bg-green-50': event.status === 'completed',
                    'text-blue-600 bg-blue-50': event.status === 'upcoming',
                    'text-yellow-600 bg-yellow-50': event.status === 'due-soon',
                    'text-red-600 bg-red-50': event.status === 'overdue',
                  }"
                  class="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                >
                  {{ formatStatus(event.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
</template>

<script setup lang="ts">
import { useProfileStore } from '~/stores/profile';

const api = useApi();
const route = useRoute();
const profileStore = useProfileStore();
const programId = route.params.id as string;
const profileIdParam = route.query.profile as string | undefined;

const program = ref<any>(null);
const profiles = ref<any[]>([]);
const selectedProfile = ref<any>(null);
const readiness = ref<any>(null);
const loading = ref(true);
const error = ref("");
const activeTab = ref("checklist");
const checklistItems = ref<Map<string, any>>(new Map());

const formatDegreeType = (type: string) => {
  const map: Record<string, string> = {
    associate: "Associate's",
    bachelor: "Bachelor's",
    masters: "Master's",
    phd: "PhD",
  };
  return map[type] || type;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatStatus = (status: string) => {
  const map: Record<string, string> = {
    pending: "Pending",
    "in-progress": "In Progress",
    completed: "Completed",
    upcoming: "Upcoming",
    "due-soon": "Due Soon",
    overdue: "Overdue",
  };
  return map[status] || status;
};

const getDueDate = (requirementId: string): string => {
  if (!selectedProfile.value) return "N/A";
  const item = checklistItems.value.get(requirementId);
  return item ? formatDate(item.dueDate) : "N/A";
};

const getDueDateClass = (requirementId: string): string => {
  if (!selectedProfile.value) return "";
  const item = checklistItems.value.get(requirementId);
  if (!item) return "text-gray-600";
  const daysUntilDue = Math.ceil(
    (new Date(item.dueDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );
  if (daysUntilDue < 0) return "text-red-600";
  if (daysUntilDue <= 7) return "text-yellow-600";
  return "text-gray-600";
};

const getItemStatus = (requirementId: string): string => {
  const item = checklistItems.value.get(requirementId);
  return item ? item.status : "pending";
};

const handleChecklistChange = (requirementId: string, event: Event) => {
  const checked = (event.target as HTMLInputElement).checked;
  updateItem(requirementId, checked);
};

const loadReadiness = async () => {
  if (!selectedProfile.value) return;

  try {
    const readinessRes = await api.getReadiness(selectedProfile.value.id, programId);
    readiness.value = readinessRes.data;

    // Fetch and populate checklist items
    await loadChecklistItems();
  } catch (err) {
    console.error("Failed to load readiness", err);
  }
};

const loadChecklistItems = async () => {
  if (!selectedProfile.value) return;

  try {
    const itemsRes = await api.getChecklistItems(selectedProfile.value.id, programId);
    checklistItems.value.clear();

    itemsRes.data.items.forEach((item: any) => {
      checklistItems.value.set(item.requirementId, {
        id: item.id,
        requirementId: item.requirementId,
        dueDate: item.dueDate,
        status: item.status,
        notes: item.notes,
      });
    });
  } catch (err) {
    console.error("Failed to load checklist items", err);
  }
};

const updateItem = async (requirementId: string, isCompleted: boolean) => {
  if (!selectedProfile.value) return;

  try {
    const newStatus = isCompleted ? "completed" : "pending";
    await api.updateChecklistItem(
      selectedProfile.value.id,
      programId,
      requirementId,
      newStatus,
      ""
    );

    await loadReadiness();
  } catch (err) {
    console.error("Failed to update checklist item", err);
  }
};

const selectProfile = async (profile: any) => {
  selectedProfile.value = profile;
  profileStore.setProfileId(profile.id);
  await createChecklistAndLoadReadiness();
};

const createChecklistAndLoadReadiness = async () => {
  if (!selectedProfile.value) return;

  try {
    // Check if checklist already exists by trying to fetch items
    const existingItems = await api.getChecklistItems(selectedProfile.value.id, programId);
    
    // If no items exist, create the checklist
    if (!existingItems.data.items || existingItems.data.items.length === 0) {
      await api.createChecklist(selectedProfile.value.id, programId);
    }

    // Then load readiness and checklist items
    await loadReadiness();
  } catch (err) {
    error.value = "Failed to load readiness data";
    console.error(err);
  }
};

onMounted(async () => {
  try {
    const programRes = await api.getProgram(programId);
    program.value = programRes.data;

    const profilesRes = await api.listProfiles();
    profiles.value = profilesRes.data;

    if (profiles.value.length === 0) {
      error.value = "Please create a profile first to view this program.";
    }

    // 1. Check if profile ID is in store (preferred)
    if (profileStore.currentProfileId) {
      const profile = profiles.value.find((p) => p.id === profileStore.currentProfileId);
      if (profile) {
        selectedProfile.value = profile;
        // Create checklist if needed, then load readiness
        await createChecklistAndLoadReadiness();
      }
    }
    // 2. Auto-select profile if provided in query params
    else if (profileIdParam) {
      const profile = profiles.value.find((p) => p.id === profileIdParam);
      if (profile) {
        selectedProfile.value = profile;
        profileStore.setProfileId(profile.id);
        // Create checklist if needed, then load readiness
        await createChecklistAndLoadReadiness();
      }
    }
  } catch (err) {
    error.value = "Failed to load program details";
    console.error(err);
  } finally {
    loading.value = false;
  }
});
</script>
