// Product Data Model - Strict TypeScript Types for DummyJSON Products API

export interface Review {
	rating: number
	comment: string
	date: string
	reviewerName: string
	reviewerEmail: string
}

export interface ProductDimensions {
	width: number
	height: number
	depth: number
}

export interface ProductMeta {
	createdAt: string
	updatedAt: string
	barcode: string
	qrCode: string
}

export type AvailabilityStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'

export interface Product {
	id: number
	title: string
	description: string
	category: string
	price: number
	discountPercentage: number
	rating: number
	stock: number

	tags: string[]

	brand: string
	sku: string
	weight: number

	dimensions: ProductDimensions

	warrantyInformation: string
	shippingInformation: string
	availabilityStatus: AvailabilityStatus

	reviews: Review[]

	returnPolicy: string
	minimumOrderQuantity: number

	meta: ProductMeta

	images: string[]
	thumbnail: string
}

// API Response Types
export interface ProductsResponse {
	products: Product[]
	total: number
	skip: number
	limit: number
}

export interface CategoriesResponse {
	slug: string
	name: string
	url: string
}

// Sort Options
export type SortOption =
	| 'price-asc'
	| 'price-desc'
	| 'rating-asc'
	| 'rating-desc'
	| 'none'

// Filter State
export interface FilterState {
	category: string | null
	sortBy: SortOption
	searchQuery: string
}
