// App Constants

// Colors
export const colors = {
	primary: {
		50: '#EEF2FF',
		100: '#E0E7FF',
		200: '#C7D2FE',
		300: '#A5B4FC',
		400: '#818CF8',
		500: '#6366F1',
		600: '#4F46E5',
		700: '#4338CA',
		800: '#3730A3',
		900: '#312E81',
	},
	gray: {
		50: '#F9FAFB',
		100: '#F3F4F6',
		200: '#E5E7EB',
		300: '#D1D5DB',
		400: '#9CA3AF',
		500: '#6B7280',
		600: '#4B5563',
		700: '#374151',
		800: '#1F2937',
		900: '#111827',
	},
	success: '#10B981',
	warning: '#F59E0B',
	error: '#EF4444',
	info: '#3B82F6',
} as const

// API Configuration
export const API_CONFIG = {
	BASE_URL: 'https://dummyjson.com',
	ITEMS_PER_PAGE: 20,
	REQUEST_TIMEOUT: 10000,
} as const

// App Information
export const APP_INFO = {
	name: 'Shoply',
	version: '1.0.0',
	description: 'Your premium shopping companion',
} as const

// Storage Keys
export const STORAGE_KEYS = {
	SAVED_PRODUCTS: 'shoply-saved-products',
	USER_PREFERENCES: 'shoply-user-preferences',
} as const
