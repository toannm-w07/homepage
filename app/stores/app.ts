import { defineStore } from 'pinia'

export interface AppState {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Notification[]
  loading: boolean
  pageTitle: string
}

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  timestamp: number
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    theme: 'light',
    sidebarOpen: false,
    notifications: [],
    loading: false,
    pageTitle: 'WTech Homepage'
  }),

  getters: {
    // Get unread notifications count
    unreadNotificationsCount: (state): number => {
      return state.notifications.length
    },

    // Get notifications by type
    notificationsByType: (state) => (type: Notification['type']) => {
      return state.notifications.filter(notification => notification.type === type)
    },

    // Check if dark theme is active
    isDarkTheme: (state): boolean => {
      return state.theme === 'dark'
    }
  },

  actions: {
    // Toggle theme
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      // Apply theme to document
      if (process.client) {
        document.documentElement.classList.toggle('dark', this.theme === 'dark')
      }
    },

    // Set theme
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
      if (process.client) {
        document.documentElement.classList.toggle('dark', theme === 'dark')
      }
    },

    // Toggle sidebar
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },

    // Set sidebar state
    setSidebarOpen(open: boolean) {
      this.sidebarOpen = open
    },

    // Add notification
    addNotification(notification: Omit<Notification, 'id' | 'timestamp'>) {
      const newNotification: Notification = {
        ...notification,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now()
      }

      this.notifications.push(newNotification)

      // Auto remove notification after duration
      if (notification.duration && notification.duration > 0) {
        setTimeout(() => {
          this.removeNotification(newNotification.id)
        }, notification.duration)
      }
    },

    // Remove notification
    removeNotification(id: string) {
      const index = this.notifications.findIndex(n => n.id === id)
      if (index > -1) {
        this.notifications.splice(index, 1)
      }
    },

    // Clear all notifications
    clearNotifications() {
      this.notifications = []
    },

    // Set loading state
    setLoading(loading: boolean) {
      this.loading = loading
    },

    // Set page title
    setPageTitle(title: string) {
      this.pageTitle = title
      if (process.client) {
        document.title = `${title} - WTech Homepage`
      }
    },

    // Show success notification
    showSuccess(title: string, message: string, duration = 5000) {
      this.addNotification({
        type: 'success',
        title,
        message,
        duration
      })
    },

    // Show error notification
    showError(title: string, message: string, duration = 0) {
      this.addNotification({
        type: 'error',
        title,
        message,
        duration
      })
    },

    // Show warning notification
    showWarning(title: string, message: string, duration = 5000) {
      this.addNotification({
        type: 'warning',
        title,
        message,
        duration
      })
    },

    // Show info notification
    showInfo(title: string, message: string, duration = 5000) {
      this.addNotification({
        type: 'info',
        title,
        message,
        duration
      })
    }
  }
})
