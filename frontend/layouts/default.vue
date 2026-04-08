<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav class="flex items-center justify-between">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <div class="text-2xl font-bold text-indigo-600">🦉</div>
            <span class="text-xl font-bold text-gray-900">Scholarship Owl</span>
          </NuxtLink>
          <ul class="flex items-center space-x-6">
            <li>
              <NuxtLink to="/" class="text-gray-600 hover:text-gray-900">
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/programs" class="text-gray-600 hover:text-gray-900">
                Programs
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="profileStore.currentProfileId ? '/dashboard' : '/profile'" class="text-gray-600 hover:text-gray-900">
                {{ profileStore.currentProfileId ? 'Dashboard' : 'My Profile' }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p class="text-gray-600 text-center">
          &copy; 2024 Scholarship Owl. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useProfileStore } from '~/stores/profile';

const profileStore = useProfileStore();
</script>
