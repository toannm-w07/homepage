<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
    <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">Contact Form</h3>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Name Input -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
          Full Name <span class="text-red-500">*</span>
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          name="name"
          required
          :class="[
            'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500',
            errors.name ? 'border-red-500' : 'border-gray-300'
          ]"
          placeholder="Enter your full name"
          @blur="validateField('name')"
        />
        <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
      </div>

      <!-- Email Input -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
          Email Address <span class="text-red-500">*</span>
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          name="email"
          required
          :class="[
            'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500',
            errors.email ? 'border-red-500' : 'border-gray-300'
          ]"
          placeholder="Enter your email address"
          @blur="validateField('email')"
        />
        <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
      </div>

      <!-- Message Input -->
      <div>
        <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
          Message <span class="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          v-model="form.message"
          name="message"
          required
          rows="4"
          :class="[
            'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500',
            errors.message ? 'border-red-500' : 'border-gray-300'
          ]"
          placeholder="Enter your message"
          @blur="validateField('message')"
        ></textarea>
        <p v-if="errors.message" class="mt-1 text-sm text-red-600">{{ errors.message }}</p>
      </div>

      <!-- Submit Button -->
      <div>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isSubmitting" class="flex items-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting...
          </span>
          <span v-else>Submit</span>
        </button>
      </div>

      <!-- Success Message -->
      <div v-if="showSuccess" class="p-4 bg-green-50 border border-green-200 rounded-md">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-green-800">
              Thank you! Your message has been sent successfully.
            </p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useContactStore } from '~/stores/contact'
import { useAppStore } from '~/stores/app'

// Use Pinia stores
const contactStore = useContactStore()
const appStore = useAppStore()

// Form data - now using store
const form = contactStore.currentForm

// Error handling
const errors = reactive({
  name: '',
  email: '',
  message: ''
})

// UI state
const showSuccess = ref(false)

// Computed properties from store
const isSubmitting = computed(() => contactStore.isSubmitting)
const isFormValid = computed(() => contactStore.isFormValid)

// Validation rules
const validationRules = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]+$/,
    message: 'Name must be 2-50 characters and contain only letters and spaces'
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 500,
    message: 'Message must be 10-500 characters long'
  }
}

// Validate individual field
const validateField = (fieldName) => {
  const value = form[fieldName].trim()
  const rules = validationRules[fieldName]
  
  // Clear previous error
  errors[fieldName] = ''
  
  // Required validation
  if (rules.required && !value) {
    errors[fieldName] = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`
    return false
  }
  
  // Skip other validations if field is empty and not required
  if (!value && !rules.required) {
    return true
  }
  
  // Min length validation
  if (rules.minLength && value.length < rules.minLength) {
    errors[fieldName] = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${rules.minLength} characters`
    return false
  }
  
  // Max length validation
  if (rules.maxLength && value.length > rules.maxLength) {
    errors[fieldName] = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be no more than ${rules.maxLength} characters`
    return false
  }
  
  // Pattern validation
  if (rules.pattern && !rules.pattern.test(value)) {
    errors[fieldName] = rules.message
    return false
  }
  
  return true
}

// Validate entire form
const validateForm = () => {
  let isValid = true
  
  // Validate all fields
  Object.keys(validationRules).forEach(fieldName => {
    if (!validateField(fieldName)) {
      isValid = false
    }
  })
  
  return isValid
}

// Clear form
const clearForm = () => {
  contactStore.resetForm()
  errors.name = ''
  errors.email = ''
  errors.message = ''
}

// Handle form submission
const handleSubmit = async () => {
  // Validate form before submission
  if (!validateForm()) {
    appStore.showError('Validation Error', 'Please fill in all required fields correctly')
    return
  }
  
  showSuccess.value = false
  
  try {
    // Submit form using Pinia store
    const submission = await contactStore.submitForm()
    
    if (submission.status === 'submitted') {
      // Show success message
      showSuccess.value = true
      appStore.showSuccess('Success!', 'Your message has been sent successfully')
      
      // Clear form after successful submission
      setTimeout(() => {
        clearForm()
        showSuccess.value = false
      }, 3000)
    } else {
      appStore.showError('Submission Failed', submission.response || 'Please try again')
    }
    
  } catch (error) {
    console.error('Form submission error:', error)
    appStore.showError('Error', 'Failed to submit form. Please try again.')
  }
}

// Load submissions on component mount
onMounted(() => {
  contactStore.loadSubmissions()
})
</script>
