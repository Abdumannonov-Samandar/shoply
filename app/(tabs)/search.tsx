import { Ionicons } from '@expo/vector-icons'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
	ActivityIndicator,
	FlatList,
	Pressable,
	Text,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CategoryFilter } from '../../components/CategoryFilter'
import { EmptyState } from '../../components/EmptyState'
import { ErrorState } from '../../components/ErrorState'
import { ProductCard } from '../../components/ProductCard'
import { SearchBar } from '../../components/SearchBar'
import { ProductGridSkeleton } from '../../components/Skeleton'
import { SortPicker } from '../../components/SortPicker'
import {
	fetchCategories,
	fetchProductsByCategory,
	searchProducts,
} from '../../services/api'
import {
	CategoriesResponse,
	Product,
	ProductsResponse,
	SortOption,
} from '../../types/product'

const ITEMS_PER_PAGE = 20

export default function SearchScreen() {
	const [searchQuery, setSearchQuery] = useState('')
	const [products, setProducts] = useState<Product[]>([])
	const [categories, setCategories] = useState<CategoriesResponse[]>([])
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
	const [sortBy, setSortBy] = useState<SortOption>('none')

	const [loading, setLoading] = useState(false)
	const [loadingMore, setLoadingMore] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [hasSearched, setHasSearched] = useState(false)

	const [page, setPage] = useState(0)
	const [hasMore, setHasMore] = useState(true)

	// Load categories on mount
	useEffect(() => {
		loadCategories()
	}, [])

	const loadCategories = async () => {
		try {
			const data = await fetchCategories()
			setCategories(data)
		} catch (err) {
			console.error('Failed to load categories:', err)
		}
	}

	const handleSearch = useCallback(async () => {
		if (searchQuery.trim().length === 0 && !selectedCategory) return

		try {
			setLoading(true)
			setError(null)
			setHasSearched(true)
			setPage(0)

			let response: ProductsResponse

			if (selectedCategory && !searchQuery.trim()) {
				response = await fetchProductsByCategory(
					selectedCategory,
					0,
					ITEMS_PER_PAGE,
				)
			} else {
				response = await searchProducts(searchQuery.trim(), 0, ITEMS_PER_PAGE)
				// If category is selected, filter results
				if (selectedCategory) {
					response.products = response.products.filter(
						p => p.category === selectedCategory,
					)
				}
			}

			setProducts(response.products)
			setHasMore(response.products.length === ITEMS_PER_PAGE)
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Search failed')
			setProducts([])
		} finally {
			setLoading(false)
		}
	}, [searchQuery, selectedCategory])

	const handleLoadMore = useCallback(async () => {
		if (loadingMore || !hasMore || loading) return

		try {
			setLoadingMore(true)
			const skip = (page + 1) * ITEMS_PER_PAGE

			let response: ProductsResponse
			if (selectedCategory && !searchQuery.trim()) {
				response = await fetchProductsByCategory(
					selectedCategory,
					skip,
					ITEMS_PER_PAGE,
				)
			} else {
				response = await searchProducts(
					searchQuery.trim(),
					skip,
					ITEMS_PER_PAGE,
				)
				if (selectedCategory) {
					response.products = response.products.filter(
						p => p.category === selectedCategory,
					)
				}
			}

			setProducts(prev => [...prev, ...response.products])
			setHasMore(response.products.length === ITEMS_PER_PAGE)
			setPage(p => p + 1)
		} catch (err) {
			console.error('Load more failed:', err)
		} finally {
			setLoadingMore(false)
		}
	}, [loadingMore, hasMore, loading, page, searchQuery, selectedCategory])

	const handleCategoryChange = useCallback((category: string | null) => {
		setSelectedCategory(category)
		setProducts([])
		setHasSearched(false)
	}, [])

	const handleSortChange = useCallback((sort: SortOption) => {
		setSortBy(sort)
	}, [])

	const clearSearch = useCallback(() => {
		setSearchQuery('')
		setProducts([])
		setHasSearched(false)
		setSelectedCategory(null)
	}, [])

	// Sort products
	const sortedProducts = useMemo(() => {
		const sorted = [...products]
		switch (sortBy) {
			case 'price-asc':
				return sorted.sort((a, b) => a.price - b.price)
			case 'price-desc':
				return sorted.sort((a, b) => b.price - a.price)
			case 'rating-asc':
				return sorted.sort((a, b) => a.rating - b.rating)
			case 'rating-desc':
				return sorted.sort((a, b) => b.rating - a.rating)
			default:
				return sorted
		}
	}, [products, sortBy])

	const keyExtractor = useCallback((item: Product) => item.id.toString(), [])

	const renderProduct = useCallback(
		({ item }: { item: Product }) => <ProductCard product={item} />,
		[],
	)

	// Quick search term handler
	const handleQuickSearch = useCallback((term: string) => {
		setSearchQuery(term)
	}, [])

	// Trigger search when query changes via quick search
	useEffect(() => {
		if (searchQuery && !hasSearched) {
			const timer = setTimeout(() => {
				handleSearch()
			}, 100)
			return () => clearTimeout(timer)
		}
	}, [searchQuery, hasSearched, handleSearch])

	const renderHeader = useCallback(
		() => (
			<View>
				{/* Quick Search Suggestions */}
				{!hasSearched && (
					<View className='px-4 py-2'>
						<Text className='text-gray-500 text-sm mb-2'>
							Try searching for:
						</Text>
						<View className='flex-row flex-wrap'>
							{['iPhone', 'Laptop', 'Beauty', 'Furniture'].map(term => (
								<Pressable
									key={term}
									onPress={() => handleQuickSearch(term)}
									className='bg-indigo-50 px-3 py-1.5 rounded-full mr-2 mb-2'
								>
									<Text className='text-indigo-600 font-medium'>{term}</Text>
								</Pressable>
							))}
						</View>
					</View>
				)}

				{/* Categories */}
				<CategoryFilter
					categories={categories}
					selectedCategory={selectedCategory}
					onSelectCategory={handleCategoryChange}
				/>

				{/* Results Header */}
				{hasSearched && !loading && (
					<View className='flex-row items-center justify-between px-4 py-2'>
						<View className='flex-row items-center flex-1'>
							<Text className='text-gray-500'>
								{sortedProducts.length} results
							</Text>
						</View>
						<View className='flex-row items-center'>
							<SortPicker value={sortBy} onChange={handleSortChange} />
						</View>
					</View>
				)}
			</View>
		),
		[
			hasSearched,
			categories,
			selectedCategory,
			sortBy,
			sortedProducts.length,
			loading,
			handleQuickSearch,
			handleCategoryChange,
			handleSortChange,
		],
	)

	const renderFooter = useCallback(() => {
		if (!loadingMore) return null
		return (
			<View className='py-4'>
				<ActivityIndicator size='small' color='#6366F1' />
			</View>
		)
	}, [loadingMore])

	const renderEmpty = useCallback(() => {
		if (loading) return <ProductGridSkeleton count={4} />
		if (error) return <ErrorState message={error} onRetry={handleSearch} />
		if (!hasSearched) {
			return (
				<View className='flex-1 items-center justify-center px-8 py-12'>
					<View className='w-24 h-24 rounded-full bg-indigo-50 items-center justify-center mb-6'>
						<Ionicons name='search' size={40} color='#6366F1' />
					</View>
					<Text className='text-xl font-bold text-gray-900 text-center mb-2'>
						Search Products
					</Text>
					<Text className='text-gray-500 text-center'>
						Enter a product name or select a category to start searching
					</Text>
				</View>
			)
		}
		return (
			<EmptyState
				icon='search-outline'
				title='No Results Found'
				description={`We couldn't find any products matching "${searchQuery}". Try a different search term.`}
				actionLabel='Clear Search'
				onAction={clearSearch}
			/>
		)
	}, [loading, error, hasSearched, searchQuery, handleSearch, clearSearch])

	return (
		<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
			{/* Fixed Search Bar */}
			<View className='px-4 pt-4 pb-2 bg-gray-50 border-b border-gray-100'>
				<View className='flex-row items-center'>
					<View className='flex-1'>
						<SearchBar
							value={searchQuery}
							onChangeText={setSearchQuery}
							onSearch={handleSearch}
							placeholder='Search by product name...'
						/>
					</View>
					{(searchQuery || selectedCategory || hasSearched) && (
						<Pressable
							onPress={clearSearch}
							className='ml-2 p-2 bg-red-50 rounded-full'
						>
							<Ionicons name='close' size={20} color='#EF4444' />
						</Pressable>
					)}
				</View>
			</View>

			<FlatList
				data={sortedProducts}
				renderItem={renderProduct}
				keyExtractor={keyExtractor}
				numColumns={2}
				ListHeaderComponent={renderHeader}
				ListFooterComponent={renderFooter}
				ListEmptyComponent={renderEmpty}
				contentContainerStyle={{
					paddingBottom: 16,
					flexGrow: 1,
				}}
				columnWrapperStyle={
					sortedProducts.length > 0 ? { paddingHorizontal: 4 } : undefined
				}
				onEndReached={handleLoadMore}
				onEndReachedThreshold={0.5}
				showsVerticalScrollIndicator={false}
				keyboardShouldPersistTaps='handled'
			/>
		</SafeAreaView>
	)
}
