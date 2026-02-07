import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
	ActivityIndicator,
	FlatList,
	RefreshControl,
	Text,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CategoryFilter } from '../../components/CategoryFilter'
import { ErrorState } from '../../components/ErrorState'
import { ProductCard } from '../../components/ProductCard'
import { ProductGridSkeleton } from '../../components/Skeleton'
import { SortPicker } from '../../components/SortPicker'
import {
	fetchCategories,
	fetchProducts,
	fetchProductsByCategory,
} from '../../services/api'
import {
	CategoriesResponse,
	Product,
	ProductsResponse,
	SortOption,
} from '../../types/product'

const ITEMS_PER_PAGE = 20

export default function HomeScreen() {
	const [products, setProducts] = useState<Product[]>([])
	const [categories, setCategories] = useState<CategoriesResponse[]>([])
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
	const [sortBy, setSortBy] = useState<SortOption>('none')

	const [loading, setLoading] = useState(true)
	const [refreshing, setRefreshing] = useState(false)
	const [loadingMore, setLoadingMore] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const [page, setPage] = useState(0)
	const [hasMore, setHasMore] = useState(true)

	// Use refs to track mutable values without triggering re-renders
	const pageRef = useRef(page)
	const selectedCategoryRef = useRef(selectedCategory)

	useEffect(() => {
		pageRef.current = page
	}, [page])

	useEffect(() => {
		selectedCategoryRef.current = selectedCategory
	}, [selectedCategory])

	const loadProducts = useCallback(async (reset: boolean) => {
		try {
			if (reset) {
				setLoading(true)
				setPage(0)
				pageRef.current = 0
			}
			setError(null)

			const skip = reset ? 0 : (pageRef.current + 1) * ITEMS_PER_PAGE
			const category = selectedCategoryRef.current

			let response: ProductsResponse
			if (category) {
				response = await fetchProductsByCategory(category, skip, ITEMS_PER_PAGE)
			} else {
				response = await fetchProducts(skip, ITEMS_PER_PAGE)
			}

			if (reset) {
				setProducts(response.products)
			} else {
				setProducts(prev => [...prev, ...response.products])
			}

			setHasMore(response.products.length === ITEMS_PER_PAGE)
			if (!reset) {
				setPage(p => p + 1)
				pageRef.current += 1
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to load products')
		} finally {
			setLoading(false)
			setRefreshing(false)
			setLoadingMore(false)
		}
	}, [])

	const loadInitialData = useCallback(async () => {
		try {
			setLoading(true)
			setError(null)

			const [productsData, categoriesData] = await Promise.all([
				fetchProducts(0, ITEMS_PER_PAGE),
				fetchCategories(),
			])

			setProducts(productsData.products)
			setCategories(categoriesData)
			setHasMore(productsData.products.length === ITEMS_PER_PAGE)
			setPage(0)
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to load products')
		} finally {
			setLoading(false)
		}
	}, [])

	// Initial data load
	useEffect(() => {
		loadInitialData()
	}, [loadInitialData])

	// Reload products when category changes
	useEffect(() => {
		if (selectedCategory !== null || products.length > 0) {
			loadProducts(true)
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedCategory])

	const handleRefresh = useCallback(() => {
		setRefreshing(true)
		loadProducts(true)
	}, [loadProducts])

	const handleLoadMore = useCallback(() => {
		if (!loadingMore && hasMore && !loading) {
			setLoadingMore(true)
			loadProducts(false)
		}
	}, [loadingMore, hasMore, loading, loadProducts])

	const handleCategoryChange = useCallback((category: string | null) => {
		setSelectedCategory(category)
		selectedCategoryRef.current = category
	}, [])

	const handleSortChange = useCallback((sort: SortOption) => {
		setSortBy(sort)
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

	const renderHeader = useCallback(
		() => (
			<View>
				{/* Hero Section */}
				<View className='px-4 pt-4 pb-2'>
					<Text className='text-2xl font-bold text-gray-900 mb-1'>
						Discover Amazing Products
					</Text>
					<Text className='text-gray-500'>
						Shop the best deals of the season
					</Text>
				</View>

				{/* Categories */}
				<CategoryFilter
					categories={categories}
					selectedCategory={selectedCategory}
					onSelectCategory={handleCategoryChange}
				/>

				{/* Sort & Filter Row */}
				<View className='flex-row items-center justify-between px-4 py-2'>
					<Text className='text-gray-500'>
						{sortedProducts.length} products
						{selectedCategory && (
							<Text className='text-indigo-600'> in {selectedCategory}</Text>
						)}
					</Text>
					<SortPicker value={sortBy} onChange={handleSortChange} />
				</View>
			</View>
		),
		[
			categories,
			selectedCategory,
			sortBy,
			sortedProducts.length,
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

	// Loading state
	if (loading && products.length === 0) {
		return (
			<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
				<View className='px-4 pt-4 pb-2'>
					<Text className='text-2xl font-bold text-gray-900 mb-1'>
						Discover Amazing Products
					</Text>
					<Text className='text-gray-500'>
						Shop the best deals of the season
					</Text>
				</View>
				<ProductGridSkeleton count={6} />
			</SafeAreaView>
		)
	}

	// Error state
	if (error && products.length === 0) {
		return (
			<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
				<ErrorState message={error} onRetry={loadInitialData} />
			</SafeAreaView>
		)
	}

	return (
		<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
			<FlatList
				data={sortedProducts}
				renderItem={renderProduct}
				keyExtractor={keyExtractor}
				numColumns={2}
				ListHeaderComponent={renderHeader}
				ListFooterComponent={renderFooter}
				contentContainerStyle={{ paddingBottom: 16 }}
				columnWrapperStyle={{ paddingHorizontal: 4 }}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={handleRefresh}
						colors={['#6366F1']}
						tintColor='#6366F1'
					/>
				}
				onEndReached={handleLoadMore}
				onEndReachedThreshold={0.5}
				showsVerticalScrollIndicator={false}
				removeClippedSubviews={true}
				maxToRenderPerBatch={10}
				windowSize={5}
				initialNumToRender={6}
			/>
		</SafeAreaView>
	)
}
