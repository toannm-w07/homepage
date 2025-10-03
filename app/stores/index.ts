// Export all stores from a central location
export { useUserStore } from './user'
export { useAppStore } from './app'
export { useContactStore } from './contact'

// Export store types
export type { User, UserState } from './user'
export type { AppState, Notification } from './app'
export type { ContactForm, ContactSubmission, ContactState } from './contact'
