import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { Product } from '../types/product'

interface SavedStore {
	saved: Product[]
	addToSaved: (product: Product) => void
	removeFromSaved: (id: number) => void
	isSaved: (id: number) => boolean
	clearAll: () => void
}

export const useSavedStore = create<SavedStore>()(
	persist(
		(set, get) => ({
			saved: [],

			addToSaved: (product: Product) => {
				const { saved } = get()
				// Prevent duplicates
				if (!saved.some(item => item.id === product.id)) {
					set({ saved: [...saved, product] })
				}
			},

			removeFromSaved: (id: number) => {
				set(state => ({
					saved: state.saved.filter(item => item.id !== id),
				}))
			},

			isSaved: (id: number) => {
				const { saved } = get()
				return saved.some(item => item.id === id)
			},

			clearAll: () => {
				set({ saved: [] })
			},
		}),
		{
			name: 'shoply-saved-products',
			storage: createJSONStorage(() => AsyncStorage),
		},
	),
)
