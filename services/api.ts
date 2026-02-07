import { CategoriesResponse, Product, ProductsResponse } from '../types/product'

const BASE_URL = 'https://dummyjson.com'

// Custom error class for API errors
class ApiError extends Error {
	status: number

	constructor(message: string, status: number) {
		super(message)
		this.name = 'ApiError'
		this.status = status
	}
}

// Generic fetch handler
async function fetchApi<T>(endpoint: string): Promise<T> {
	const response = await fetch(`${BASE_URL}${endpoint}`)

	if (!response.ok) {
		throw new ApiError(`API Error: ${response.statusText}`, response.status)
	}

	return response.json() as Promise<T>
}

// Fetch all products with pagination
export async function fetchProducts(
	skip: number = 0,
	limit: number = 20,
): Promise<ProductsResponse> {
	return fetchApi<ProductsResponse>(`/products?skip=${skip}&limit=${limit}`)
}

// Fetch single product by ID
export async function fetchProductById(id: number): Promise<Product> {
	return fetchApi<Product>(`/products/${id}`)
}

// Search products by query
export async function searchProducts(
	query: string,
	skip: number = 0,
	limit: number = 20,
): Promise<ProductsResponse> {
	const encodedQuery = encodeURIComponent(query)
	return fetchApi<ProductsResponse>(
		`/products/search?q=${encodedQuery}&skip=${skip}&limit=${limit}`,
	)
}

// Fetch all categories
export async function fetchCategories(): Promise<CategoriesResponse[]> {
	return fetchApi<CategoriesResponse[]>('/products/categories')
}

// Fetch products by category
export async function fetchProductsByCategory(
	category: string,
	skip: number = 0,
	limit: number = 20,
): Promise<ProductsResponse> {
	return fetchApi<ProductsResponse>(
		`/products/category/${category}?skip=${skip}&limit=${limit}`,
	)
}

// Export error class for type checking
export { ApiError }
