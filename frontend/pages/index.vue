<template>
  <div class="space-y-8">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-lg p-8 text-white">
      <h1 class="text-4xl font-bold mb-4">Welcome to Scholarship Owl</h1>
      <p class="text-lg text-indigo-100 mb-6">
        Your guide to understanding what you need for your dream program. Track requirements, monitor deadlines, and track your readiness score.
      </p>
      <div class="flex space-x-4">
        <NuxtLink
          :to="profileStore.currentProfileId ? '/dashboard' : '/profile'"
          class="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
        >
          {{ profileStore.currentProfileId ? 'My Profile' : 'Create Profile' }}
        </NuxtLink>
        <NuxtLink
          to="/programs"
          class="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition"
        >
          Browse Programs
        </NuxtLink>
      </div>
    </div>

    <!-- Features Section -->
    <div class="grid md:grid-cols-3 gap-6">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl mb-4">📋</div>
        <h3 class="text-lg font-semibold mb-2">Smart Checklists</h3>
        <p class="text-gray-600">
          Get automatically generated checklists tailored to each program with realistic due dates.
        </p>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl mb-4">📊</div>
        <h3 class="text-lg font-semibold mb-2">Readiness Score</h3>
        <p class="text-gray-600">
          Track your progress with a real-time readiness score based on completed requirements.
        </p>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl mb-4">📅</div>
        <h3 class="text-lg font-semibold mb-2">Timeline View</h3>
        <p class="text-gray-600">
          See all your upcoming deadlines and milestones in one organized timeline view.
        </p>
      </div>
    </div>

    <!-- Getting Started -->
    <div class="bg-blue-50 rounded-lg border border-blue-200 p-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
      <div class="space-y-3">
        <div class="flex items-start">
          <span class="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-3">1</span>
          <p class="text-gray-700">Complete your profile with your education level, GPA, and test scores</p>
        </div>
        <div class="flex items-start">
          <span class="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-3">2</span>
          <p class="text-gray-700">Browse programs and select one that interests you</p>
        </div>
        <div class="flex items-start">
          <span class="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-3">3</span>
          <p class="text-gray-700">View your personalized checklist and dashboard</p>
        </div>
        <div class="flex items-start">
          <span class="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-3">4</span>
          <p class="text-gray-700">Mark items complete and track your progress toward 100% readiness</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProfileStore } from '~/stores/profile';

const profileStore = useProfileStore();
</script>
