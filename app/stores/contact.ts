import { defineStore } from 'pinia'

export interface ContactForm {
  name: string
  email: string
  message: string
}

export interface ContactSubmission {
  id: string
  form: ContactForm
  status: 'pending' | 'submitted' | 'failed'
  timestamp: number
  response?: string
}

export interface ContactState {
  submissions: ContactSubmission[]
  currentForm: ContactForm
  isSubmitting: boolean
  lastSubmission: ContactSubmission | null
}

export const useContactStore = defineStore('contact', {
  state: (): ContactState => ({
    submissions: [],
    currentForm: {
      name: '',
      email: '',
      message: ''
    },
    isSubmitting: false,
    lastSubmission: null
  }),

  getters: {
    // Get total submissions count
    totalSubmissions: (state): number => {
      return state.submissions.length
    },

    // Get successful submissions count
    successfulSubmissions: (state): number => {
      return state.submissions.filter(sub => sub.status === 'submitted').length
    },

    // Get failed submissions count
    failedSubmissions: (state): number => {
      return state.submissions.filter(sub => sub.status === 'failed').length
    },

    // Get recent submissions (last 5)
    recentSubmissions: (state): ContactSubmission[] => {
      return state.submissions
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5)
    },

    // Check if form is valid
    isFormValid: (state): boolean => {
      return !!(
        state.currentForm.name.trim() &&
        state.currentForm.email.trim() &&
        state.currentForm.message.trim() &&
        state.currentForm.email.includes('@')
      )
    }
  },

  actions: {
    // Update form field
    updateFormField(field: keyof ContactForm, value: string) {
      this.currentForm[field] = value
    },

    // Reset form
    resetForm() {
      this.currentForm = {
        name: '',
        email: '',
        message: ''
      }
    },

    // Submit contact form
    async submitForm() {
      if (!this.isFormValid) {
        throw new Error('Form is not valid')
      }

      this.isSubmitting = true

      const submission: ContactSubmission = {
        id: Math.random().toString(36).substr(2, 9),
        form: { ...this.currentForm },
        status: 'pending',
        timestamp: Date.now()
      }

      this.submissions.push(submission)
      this.lastSubmission = submission

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Simulate random success/failure for demo
        const isSuccess = Math.random() > 0.1 // 90% success rate
        
        if (isSuccess) {
          submission.status = 'submitted'
          submission.response = 'Thank you for your message! We will get back to you soon.'
        } else {
          submission.status = 'failed'
          submission.response = 'Sorry, there was an error submitting your message. Please try again.'
        }
      } catch (error) {
        submission.status = 'failed'
        submission.response = 'Network error. Please check your connection and try again.'
        throw error
      } finally {
        this.isSubmitting = false
      }

      return submission
    },

    // Retry failed submission
    async retrySubmission(submissionId: string) {
      const submission = this.submissions.find(sub => sub.id === submissionId)
      if (!submission || submission.status !== 'failed') {
        return
      }

      submission.status = 'pending'
      this.isSubmitting = true

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        submission.status = 'submitted'
        submission.response = 'Thank you for your message! We will get back to you soon.'
      } catch (error) {
        submission.status = 'failed'
        submission.response = 'Retry failed. Please try again later.'
        throw error
      } finally {
        this.isSubmitting = false
      }
    },

    // Remove submission
    removeSubmission(submissionId: string) {
      const index = this.submissions.findIndex(sub => sub.id === submissionId)
      if (index > -1) {
        this.submissions.splice(index, 1)
      }
    },

    // Clear all submissions
    clearSubmissions() {
      this.submissions = []
      this.lastSubmission = null
    },

    // Load submissions from localStorage (for persistence)
    loadSubmissions() {
      if (process.client) {
        const stored = localStorage.getItem('contact-submissions')
        if (stored) {
          try {
            this.submissions = JSON.parse(stored)
          } catch (error) {
            console.error('Failed to load submissions from localStorage:', error)
          }
        }
      }
    },

    // Save submissions to localStorage
    saveSubmissions() {
      if (process.client) {
        try {
          localStorage.setItem('contact-submissions', JSON.stringify(this.submissions))
        } catch (error) {
          console.error('Failed to save submissions to localStorage:', error)
        }
      }
    }
  }
})
