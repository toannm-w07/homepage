<template>
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
    <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
      Pinia State Management Demo
    </h3>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- User Store Demo -->
      <div class="border rounded-lg p-4">
        <h4 class="text-lg font-semibold mb-4 text-indigo-600">User Store</h4>

        <div v-if="!userStore.isAuthenticated" class="space-y-4">
          <p class="text-gray-600">Not logged in</p>
          <button
            @click="handleLogin"
            :disabled="userStore.loading"
            class="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ userStore.loading ? "Logging in..." : "Login Demo" }}
          </button>
        </div>

        <div v-else class="space-y-4">
          <div class="bg-gray-50 p-3 rounded-md">
            <p><strong>Name:</strong> {{ userStore.fullName }}</p>
            <p><strong>Email:</strong> {{ userStore.currentUser?.email }}</p>
            <p><strong>Initials:</strong> {{ userStore.initials }}</p>
          </div>
          <button
            @click="userStore.logout()"
            class="w-full bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- App Store Demo -->
      <div class="border rounded-lg p-4">
        <h4 class="text-lg font-semibold mb-4 text-green-600">App Store</h4>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span>Theme:</span>
            <button
              @click="appStore.toggleTheme()"
              class="px-3 py-1 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              {{ appStore.theme }}
            </button>
          </div>

          <div class="flex items-center justify-between">
            <span>Sidebar:</span>
            <button
              @click="appStore.toggleSidebar()"
              class="px-3 py-1 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              {{ appStore.sidebarOpen ? "Open" : "Closed" }}
            </button>
          </div>

          <div class="space-y-2">
            <button
              @click="
                appStore.showSuccess(
                  'Success!',
                  'This is a success notification'
                )
              "
              class="w-full bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-700 text-sm"
            >
              Show Success
            </button>
            <button
              @click="
                appStore.showError('Error!', 'This is an error notification')
              "
              class="w-full bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 text-sm"
            >
              Show Error
            </button>
          </div>
        </div>
      </div>

      <!-- Contact Store Demo -->
      <div class="border rounded-lg p-4">
        <h4 class="text-lg font-semibold mb-4 text-purple-600">
          Contact Store
        </h4>

        <div class="space-y-4">
          <div class="bg-gray-50 p-3 rounded-md">
            <p>
              <strong>Total Submissions:</strong>
              {{ contactStore.totalSubmissions }}
            </p>
            <p>
              <strong>Successful:</strong>
              {{ contactStore.successfulSubmissions }}
            </p>
            <p><strong>Failed:</strong> {{ contactStore.failedSubmissions }}</p>
          </div>

          <div class="space-y-2">
            <button
              @click="contactStore.loadSubmissions()"
              class="w-full bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 text-sm"
            >
              Load Submissions
            </button>
            <button
              @click="contactStore.clearSubmissions()"
              class="w-full bg-gray-600 text-white px-3 py-2 rounded-md hover:bg-gray-700 text-sm"
            >
              Clear Submissions
            </button>
          </div>
        </div>
      </div>

      <!-- Notifications Demo -->
      <div class="border rounded-lg p-4">
        <h4 class="text-lg font-semibold mb-4 text-orange-600">
          Notifications
        </h4>

        <div
          v-if="appStore.notifications.length === 0"
          class="text-gray-500 text-center py-4"
        >
          No notifications
        </div>

        <div v-else class="space-y-2 max-h-40 overflow-y-auto">
          <div
            v-for="notification in appStore.notifications"
            :key="notification.id"
            :class="[
              'p-2 rounded-md text-sm',
              {
                'bg-green-100 text-green-800': notification.type === 'success',
                'bg-red-100 text-red-800': notification.type === 'error',
                'bg-yellow-100 text-yellow-800':
                  notification.type === 'warning',
                'bg-blue-100 text-blue-800': notification.type === 'info',
              },
            ]"
          >
            <div class="flex justify-between items-start">
              <div>
                <strong>{{ notification.title }}</strong>
                <p class="text-xs mt-1">{{ notification.message }}</p>
              </div>
              <button
                @click="appStore.removeNotification(notification.id)"
                class="text-gray-500 hover:text-gray-700 ml-2"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from "~/stores/user";
import { useAppStore } from "~/stores/app";
import { useContactStore } from "~/stores/contact";

// Use Pinia stores
const userStore = useUserStore();
const appStore = useAppStore();
const contactStore = useContactStore();

// Log entire userStore with type information

const test = userStore.getData;
console.log("🚀test---->", test);
// Demo login function
const handleLogin = async () => {
  try {
    await userStore.login("demo@example.com", "password123");
    appStore.showSuccess("Login Successful", "Welcome back!");
  } catch (error) {
    console.error("Login error:", error);
    appStore.showError("Login Failed", "Please try again");
  }
};
</script>
