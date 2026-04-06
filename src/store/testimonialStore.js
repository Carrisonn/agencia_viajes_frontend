import { create } from 'zustand'

export const useTestimonialStore = create(set => ({
  testimonials: [],
  apiTestimonialsMessage: '',
  isLoading: true,

  setTestimonials: testimonials => set({ testimonials }),
  setApiTestimonialsMessage: message => set({ apiTestimonialsMessage: message }),
  setIsLoading: boolean => set({ isLoading: boolean })
}))