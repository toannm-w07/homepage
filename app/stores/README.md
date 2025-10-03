# Pinia Stores

This directory contains all Pinia stores for state management in the application.

## Available Stores

### 1. User Store (`user.ts`)
Manages user authentication and profile data.

**State:**
- `currentUser`: Current logged-in user data
- `isAuthenticated`: Authentication status
- `loading`: Loading state for async operations
- `error`: Error messages

**Getters:**
- `fullName`: User's full name
- `initials`: User's initials for avatar
- `hasRole(role)`: Check if user has specific role

**Actions:**
- `login(email, password)`: Authenticate user
- `logout()`: Logout user
- `updateProfile(updates)`: Update user profile
- `clearError()`: Clear error messages

### 2. App Store (`app.ts`)
Manages global application state and UI settings.

**State:**
- `theme`: Current theme ('light' | 'dark')
- `sidebarOpen`: Sidebar visibility state
- `notifications`: Array of notifications
- `loading`: Global loading state
- `pageTitle`: Current page title

**Getters:**
- `unreadNotificationsCount`: Number of unread notifications
- `notificationsByType(type)`: Filter notifications by type
- `isDarkTheme`: Check if dark theme is active

**Actions:**
- `toggleTheme()`: Toggle between light/dark theme
- `setTheme(theme)`: Set specific theme
- `toggleSidebar()`: Toggle sidebar visibility
- `addNotification(notification)`: Add new notification
- `removeNotification(id)`: Remove specific notification
- `showSuccess(title, message)`: Show success notification
- `showError(title, message)`: Show error notification
- `showWarning(title, message)`: Show warning notification
- `showInfo(title, message)`: Show info notification

### 3. Contact Store (`contact.ts`)
Manages contact form submissions and form state.

**State:**
- `submissions`: Array of form submissions
- `currentForm`: Current form data
- `isSubmitting`: Form submission state
- `lastSubmission`: Most recent submission

**Getters:**
- `totalSubmissions`: Total number of submissions
- `successfulSubmissions`: Number of successful submissions
- `failedSubmissions`: Number of failed submissions
- `recentSubmissions`: Last 5 submissions
- `isFormValid`: Check if current form is valid

**Actions:**
- `updateFormField(field, value)`: Update specific form field
- `resetForm()`: Reset form to initial state
- `submitForm()`: Submit contact form
- `retrySubmission(id)`: Retry failed submission
- `removeSubmission(id)`: Remove specific submission
- `clearSubmissions()`: Clear all submissions
- `loadSubmissions()`: Load submissions from localStorage
- `saveSubmissions()`: Save submissions to localStorage

## Usage

### In Components

```vue
<script setup>
import { useUserStore } from '~/stores/user'
import { useAppStore } from '~/stores/app'
import { useContactStore } from '~/stores/contact'

// Use stores
const userStore = useUserStore()
const appStore = useAppStore()
const contactStore = useContactStore()

// Access state
const isLoggedIn = userStore.isAuthenticated
const theme = appStore.theme

// Call actions
await userStore.login('email@example.com', 'password')
appStore.showSuccess('Success!', 'Operation completed')
</script>
```

### Store Composition

Stores are automatically available throughout the application via Nuxt's auto-imports. You can use them in any component without explicit imports.

## Persistence

- Contact submissions are persisted to localStorage
- User authentication state is not persisted (resets on page refresh)
- App settings (theme, etc.) are not persisted by default

## TypeScript Support

All stores are fully typed with TypeScript interfaces for better development experience and type safety.
