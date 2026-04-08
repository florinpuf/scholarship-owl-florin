<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900 mb-8">Programs</h1>

    <!-- Filter Section -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="grid md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Search Programs
          </label>
          <input
            v-model="searchQuery"
            @input="applyFiltersDebounced"
            type="text"
            placeholder="MBA, Computer Science..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Degree Type
          </label>
          <select
            v-model="degreeFilter"
            @change="() => applyFilters()"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Types</option>
            <option value="associate">Associate's</option>
            <option value="bachelor">Bachelor's</option>
            <option value="masters">Master's</option>
            <option value="phd">PhD</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            @click="applyFilters(true)"
            class="w-full bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 transition"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading programs...</p>
    </div>

    <!-- Error State -->
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
      {{ error }}
    </div>

    <!-- Programs Grid -->
    <div v-if="!loading && programs.length > 0" class="grid md:grid-cols-2 gap-6">
      <div
        v-for="program in programs"
        :key="program.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer"
        @click="selectProgram(program)"
      >
        <div class="p-6">
          <div class="mb-2">
            <span class="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">
              {{ formatDegreeType(program.degreeType) }}
            </span>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">{{ program.name }}</h3>
          <p class="text-gray-600 mb-2">{{ program.school }}</p>
          <p class="text-gray-500 text-sm mb-4">{{ program.description }}</p>
          <div class="mb-4">
            <p class="text-sm text-gray-600">
              <strong>Deadline:</strong> {{ formatDate(program.applicationDeadline) }}
            </p>
            <p class="text-sm text-gray-600">
              <strong>Requirements:</strong> {{ program.requirements.length }}
            </p>
          </div>
          <button
            class="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            View Details
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!loading && programs.length === 0" class="text-center py-12">
      <p class="text-gray-600 mb-4">No programs found matching your criteria.</p>
      <button
        @click="applyFilters(true)"
        class="text-indigo-600 hover:text-indigo-700 font-semibold"
      >
        Clear filters
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi();
const router = useRouter();

const programs = ref<any[]>([]);
const loading = ref(false);
const error = ref("");
const searchQuery = ref("");
const degreeFilter = ref("");
let debounceTimer: NodeJS.Timeout | null = null;

const applyFiltersDebounced = () => {
  // Clear the previous timeout
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  // Set a new timeout
  debounceTimer = setTimeout(() => {
    applyFilters();
  }, 500); // Wait 500ms after user stops typing
};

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

const applyFilters = async (clear = false) => {
  loading.value = true;
  error.value = "";

  try {
    const filters: any = {};
    if (!clear) {
      if (searchQuery.value) filters.search = searchQuery.value;
      if (degreeFilter.value) filters.degreeType = degreeFilter.value;
    }

    const response = await api.listPrograms(filters);
    
    // Handle both cases: direct data or wrapped in response.data
    const programsData = response.data?.programs || response.programs;
    programs.value = programsData || [];
  } catch (err: any) {
    console.error("Filter error:", err);
    error.value = err.message || "Failed to load programs";
  } finally {
    loading.value = false;
  }
};

const selectProgram = (program: any) => {
  // Store program ID in session or navigate to program detail
  router.push(`/program/${program.id}`);
};

onMounted(() => {
  applyFilters();
});
</script>
