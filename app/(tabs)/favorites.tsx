import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import React, { useCallback, useMemo, useState } from 'react'
import {
	Alert,
	FlatList,
	Pressable,
	ScrollView,
	Text,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { EmptyState } from '../../components/EmptyState'
import { ProductCard } from '../../components/ProductCard'
import { SortPicker } from '../../components/SortPicker'
import { useSavedStore } from '../../store/savedStore'
import { Product, SortOption } from '../../types/product'

export default function FavoritesScreen() {
	const { saved, clearAll } = useSavedStore()
	const [sortBy, setSortBy] = useState<SortOption>('none')

	const handleClearAll = useCallback(() => {
		Alert.alert(
			'Clear All Favorites',
			'Are you sure you want to remove all saved items? This action cannot be undone.',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Clear All',
					style: 'destructive',
					onPress: () => clearAll(),
				},
			],
		)
	}, [clearAll])

	const handleSortChange = useCallback((sort: SortOption) => {
		setSortBy(sort)
	}, [])

	const goToHome = useCallback(() => {
		router.replace('/(tabs)')
	}, [])

	// Sort products
	const sortedProducts = useMemo(() => {
		const sorted = [...saved]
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
	}, [saved, sortBy])

	// Calculate statistics
	const stats = useMemo(() => {
		const totalOriginal = saved.reduce((sum, p) => sum + p.price, 0)
		const totalDiscounted = saved.reduce((sum, p) => {
			return sum + p.price * (1 - p.discountPercentage / 100)
		}, 0)
		const totalSavings = totalOriginal - totalDiscounted
		const avgRating =
			saved.length > 0
				? saved.reduce((sum, p) => sum + p.rating, 0) / saved.length
				: 0
		const avgDiscount =
			saved.length > 0
				? saved.reduce((sum, p) => sum + p.discountPercentage, 0) / saved.length
				: 0

		// Category distribution
		const categoryCount: Record<string, number> = {}
		saved.forEach(p => {
			categoryCount[p.category] = (categoryCount[p.category] || 0) + 1
		})
		const topCategories = Object.entries(categoryCount)
			.sort((a, b) => b[1] - a[1])
			.slice(0, 3)

		return {
			totalOriginal,
			totalDiscounted,
			totalSavings,
			avgRating,
			avgDiscount,
			topCategories,
		}
	}, [saved])

	const keyExtractor = useCallback((item: Product) => item.id.toString(), [])

	const renderProduct = useCallback(
		({ item }: { item: Product }) => <ProductCard product={item} />,
		[],
	)

	const renderHeader = useCallback(
		() => (
			<View>
				{/* Main Summary Card */}
				<View
					className='mx-4 mt-4 mb-3 rounded-2xl overflow-hidden'
					style={{
						backgroundColor: '#4F46E5',
						shadowColor: '#4F46E5',
						shadowOffset: { width: 0, height: 8 },
						shadowOpacity: 0.3,
						shadowRadius: 16,
						elevation: 8,
					}}
				>
					{/* Background decorations */}
					<View className='absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/10' />
					<View className='absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-white/5' />

					<View className='p-5'>
						{/* Header Row */}
						<View className='flex-row items-center justify-between mb-4'>
							<View className='flex-row items-center'>
								<View className='w-14 h-14 rounded-2xl bg-white/20 items-center justify-center mr-4'>
									<Ionicons name='heart' size={28} color='#FFFFFF' />
								</View>
								<View>
									<Text className='text-white/70 text-sm font-medium'>
										My Wishlist
									</Text>
									<Text className='text-white text-3xl font-bold'>
										{saved.length} items
									</Text>
								</View>
							</View>
							{saved.length > 0 && (
								<View className='bg-white/20 px-3 py-1.5 rounded-full'>
									<Text className='text-white text-xs font-semibold'>
										{stats.avgDiscount.toFixed(0)}% avg off
									</Text>
								</View>
							)}
						</View>

						{/* Stats Grid */}
						<View className='flex-row border-t border-white/20 pt-4'>
							<View className='flex-1 border-r border-white/20 pr-3'>
								<Text className='text-white/60 text-xs mb-1'>Total Value</Text>
								<Text className='text-white text-xl font-bold'>
									${stats.totalDiscounted.toFixed(2)}
								</Text>
								{stats.totalSavings > 0 && (
									<Text className='text-white/50 text-xs line-through'>
										${stats.totalOriginal.toFixed(2)}
									</Text>
								)}
							</View>
							<View className='flex-1 border-r border-white/20 px-3'>
								<Text className='text-white/60 text-xs mb-1'>You Save</Text>
								<Text className='text-emerald-300 text-xl font-bold'>
									${stats.totalSavings.toFixed(2)}
								</Text>
								{stats.totalSavings > 0 && (
									<Text className='text-emerald-300/70 text-xs'>
										(
										{((stats.totalSavings / stats.totalOriginal) * 100).toFixed(
											0,
										)}
										% off)
									</Text>
								)}
							</View>
							<View className='flex-1 pl-3'>
								<Text className='text-white/60 text-xs mb-1'>Avg Rating</Text>
								<View className='flex-row items-center'>
									<Ionicons name='star' size={16} color='#FBBF24' />
									<Text className='text-white text-xl font-bold ml-1'>
										{stats.avgRating.toFixed(1)}
									</Text>
								</View>
							</View>
						</View>
					</View>
				</View>

				{/* Top Categories */}
				{stats.topCategories.length > 0 && (
					<View className='mx-4 mb-3'>
						<Text className='text-gray-500 text-xs font-medium mb-2 uppercase tracking-wide'>
							Top Categories
						</Text>
						<ScrollView horizontal showsHorizontalScrollIndicator={false}>
							{stats.topCategories.map(([category, count]) => (
								<View
									key={category}
									className='bg-white border border-gray-100 rounded-xl px-4 py-2.5 mr-2 flex-row items-center'
									style={{
										shadowColor: '#000',
										shadowOffset: { width: 0, height: 1 },
										shadowOpacity: 0.05,
										shadowRadius: 4,
										elevation: 1,
									}}
								>
									<View className='w-6 h-6 rounded-full bg-indigo-100 items-center justify-center mr-2'>
										<Text className='text-indigo-600 text-xs font-bold'>
											{count}
										</Text>
									</View>
									<Text className='text-gray-700 font-medium capitalize'>
										{category.replace(/-/g, ' ')}
									</Text>
								</View>
							))}
						</ScrollView>
					</View>
				)}

				{/* Actions Row */}
				{saved.length > 0 && (
					<View className='flex-row items-center justify-between px-4 py-2'>
						<Pressable
							onPress={handleClearAll}
							className='flex-row items-center bg-red-50 px-4 py-2.5 rounded-xl active:bg-red-100'
						>
							<Ionicons name='trash-outline' size={18} color='#EF4444' />
							<Text className='text-red-500 ml-2 font-semibold'>Clear All</Text>
						</Pressable>

						<SortPicker value={sortBy} onChange={handleSortChange} />
					</View>
				)}
			</View>
		),
		[saved.length, stats, sortBy, handleClearAll, handleSortChange],
	)

	// Empty state
	if (saved.length === 0) {
		return (
			<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
				{renderHeader()}
				<EmptyState
					icon='heart-outline'
					title='No Saved Items'
					description='Items you save will appear here. Start exploring and tap the heart icon to save products you love!'
					actionLabel='Browse Products'
					onAction={goToHome}
				/>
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
				contentContainerStyle={{ paddingBottom: 16 }}
				columnWrapperStyle={{ paddingHorizontal: 4 }}
				showsVerticalScrollIndicator={false}
				removeClippedSubviews={true}
			/>
		</SafeAreaView>
	)
}
