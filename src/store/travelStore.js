import { create } from 'zustand'

export const useTravelStore = create(set => ({
  travels: [],
  selectedTravel: null,
  apiTravelsMessage: '',
  isLoading: true,

  setTravels: travels => set({ travels }),
  setSelectedTravel: travel => set({ selectedTravel: travel }),
  setApiTravelsMessage: message => set({ apiTravelsMessage: message }),
  setIsLoading: boolean => set({ isLoading: boolean })
}))