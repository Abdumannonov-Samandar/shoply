// Utility Functions

/**
 * Formats a price number to a currency string
 */
export function formatPrice(price: number, currency: string = 'USD'): string {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency,
	}).format(price)
}

/**
 * Calculates the discounted price
 */
export function calculateDiscountedPrice(
	price: number,
	discountPercentage: number,
): number {
	return price * (1 - discountPercentage / 100)
}

/**
 * Formats a date string to a human-readable format
 */
export function formatDate(dateString: string): string {
	const date = new Date(dateString)
	return date.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
	})
}

/**
 * Truncates a string to a maximum length
 */
export function truncateString(str: string, maxLength: number): string {
	if (str.length <= maxLength) return str
	return str.slice(0, maxLength - 3) + '...'
}

/**
 * Generates a random ID for keys
 */
export function generateId(): string {
	return Math.random().toString(36).substring(2, 9)
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
	func: T,
	delay: number,
): (...args: Parameters<T>) => void {
	let timeoutId: ReturnType<typeof setTimeout>
	return (...args: Parameters<T>) => {
		clearTimeout(timeoutId)
		timeoutId = setTimeout(() => func(...args), delay)
	}
}

/**
 * Checks if a value is empty (null, undefined, empty string, empty array)
 */
export function isEmpty(value: unknown): boolean {
	if (value === null || value === undefined) return true
	if (typeof value === 'string') return value.trim().length === 0
	if (Array.isArray(value)) return value.length === 0
	if (typeof value === 'object') return Object.keys(value).length === 0
	return false
}

/**
 * Capitalizes the first letter of a string
 */
export function capitalize(str: string): string {
	if (!str) return ''
	return str.charAt(0).toUpperCase() + str.slice(1)
}
