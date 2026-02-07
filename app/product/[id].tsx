import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { router, Stack, useLocalSearchParams } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { Pressable, ScrollView, Share, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { fetchProductById } from '../../services/api'
import { Product } from '../../types/product'

import { AvailabilityBadge } from '../../components/AvailabilityBadge'
import { ErrorState } from '../../components/ErrorState'
import { ImageCarousel } from '../../components/ImageCarousel'
import {
	GridItem,
	InfoBox,
	InfoGrid,
	SectionHeader,
} from '../../components/InfoComponents'
import { RatingStars } from '../../components/RatingStars'
import { ReviewCard } from '../../components/ReviewCard'
import { SaveButton } from '../../components/SaveButton'
import { ProductDetailSkeleton } from '../../components/Skeleton'

export default function ProductDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>()
	const [product, setProduct] = useState<Product | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	const loadProduct = useCallback(async () => {
		if (!id) return
		try {
			setLoading(true)
			setError(null)
			const data = await fetchProductById(parseInt(id, 10))
			setProduct(data)
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Failed to load product')
		} finally {
			setLoading(false)
		}
	}, [id])

	useEffect(() => {
		loadProduct()
	}, [loadProduct])

	const handleShare = useCallback(async () => {
		if (!product) return

		try {
			await Share.share({
				title: product.title,
				message: `Check out ${product.title} - $${product.price.toFixed(2)} on Shoply!`,
			})
		} catch (err) {
			console.error('Share failed:', err)
		}
	}, [product])

	// Calculate discounted price
	const discountedPrice = product
		? product.price * (1 - product.discountPercentage / 100)
		: 0
	const savings = product ? product.price - discountedPrice : 0

	// Loading state
	if (loading) {
		return (
			<>
				<Stack.Screen
					options={{
						headerTitle: '',
						headerTransparent: true,
					}}
				/>
				<ProductDetailSkeleton />
			</>
		)
	}

	// Error state
	if (error || !product) {
		return (
			<>
				<Stack.Screen
					options={{
						headerTitle: 'Error',
						headerBackTitle: 'Back',
					}}
				/>
				<SafeAreaView edges={['bottom']} className='flex-1 bg-gray-50'>
					<ErrorState
						message={error || 'Product not found'}
						onRetry={loadProduct}
					/>
				</SafeAreaView>
			</>
		)
	}

	return (
		<>
			<Stack.Screen
				options={{
					headerTitle: '',
					headerTransparent: true,
					headerLeft: () => (
						<Pressable
							onPress={() => router.back()}
							className='w-10 h-10 rounded-full bg-white/90 items-center justify-center shadow-sm'
						>
							<Ionicons name='arrow-back' size={22} color='#111827' />
						</Pressable>
					),
					headerRight: () => (
						<View className='flex-row items-center'>
							<Pressable
								onPress={handleShare}
								className='w-10 h-10 rounded-full bg-white/90 items-center justify-center shadow-sm mr-2'
							>
								<Ionicons name='share-outline' size={20} color='#111827' />
							</Pressable>
							<SaveButton product={product} size='medium' />
						</View>
					),
				}}
			/>

			<ScrollView
				className='flex-1 bg-white'
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 100 }}
			>
				{/* Image Carousel */}
				<ImageCarousel images={product.images} thumbnail={product.thumbnail} />

				{/* Content Container */}
				<View className='px-4 pt-4'>
					{/* ==================== BASIC INFO ==================== */}
					<SectionHeader icon='information-circle' title='Basic Info' />

					{/* Category & Brand */}
					<View className='flex-row items-center mb-3'>
						<View className='bg-indigo-100 px-3 py-1 rounded-full mr-2'>
							<Text className='text-indigo-700 font-medium text-sm capitalize'>
								{product.category}
							</Text>
						</View>
						{product.brand && (
							<View className='bg-gray-100 px-3 py-1 rounded-full'>
								<Text className='text-gray-600 font-medium text-sm'>
									{product.brand}
								</Text>
							</View>
						)}
					</View>

					{/* Title */}
					<Text className='text-2xl font-bold text-gray-900 mb-2'>
						{product.title}
					</Text>

					{/* SKU */}
					<Text className='text-gray-400 text-sm mb-3'>SKU: {product.sku}</Text>

					{/* Rating */}
					<View className='flex-row items-center mb-4'>
						<RatingStars rating={product.rating} size={18} showLabel />
						<Text className='text-gray-500 ml-2'>
							({product.reviews.length} reviews)
						</Text>
					</View>

					{/* Description */}
					<View className='bg-gray-50 rounded-xl p-4 mb-4'>
						<Text className='text-gray-400 text-xs uppercase tracking-wide mb-2'>
							Description
						</Text>
						<Text className='text-gray-700 leading-6'>
							{product.description}
						</Text>
					</View>

					{/* Tags */}
					{product.tags.length > 0 && (
						<View className='flex-row flex-wrap mb-4'>
							{product.tags.map((tag, index) => (
								<View
									key={index}
									className='bg-purple-50 px-3 py-1.5 rounded-full mr-2 mb-2'
								>
									<Text className='text-purple-600 text-sm'>#{tag}</Text>
								</View>
							))}
						</View>
					)}

					{/* ==================== PRICING ==================== */}
					<SectionHeader icon='pricetag' title='Pricing' iconColor='#10B981' />

					<View className='bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 mb-4 border border-emerald-100'>
						{/* Main Price */}
						<View className='flex-row items-baseline mb-2'>
							<Text className='text-4xl font-bold text-gray-900'>
								${discountedPrice.toFixed(2)}
							</Text>
							{product.discountPercentage > 0 && (
								<Text className='text-xl text-gray-400 line-through ml-3'>
									${product.price.toFixed(2)}
								</Text>
							)}
						</View>

						{/* Discount Badge */}
						{product.discountPercentage > 0 && (
							<View className='flex-row items-center mb-3'>
								<View className='bg-red-500 px-2 py-1 rounded-lg mr-2'>
									<Text className='text-white font-bold text-sm'>
										-{Math.round(product.discountPercentage)}% OFF
									</Text>
								</View>
								<Text className='text-emerald-600 font-medium'>
									You save ${savings.toFixed(2)}
								</Text>
							</View>
						)}

						{/* Price Details Grid */}
						<View className='flex-row mt-2'>
							<View className='flex-1 bg-white/50 rounded-xl p-3 mr-2'>
								<Text className='text-gray-400 text-xs uppercase'>
									Discount
								</Text>
								<Text className='text-gray-900 font-bold text-lg'>
									{product.discountPercentage.toFixed(1)}%
								</Text>
							</View>
							<View className='flex-1 bg-white/50 rounded-xl p-3'>
								<Text className='text-gray-400 text-xs uppercase'>
									Min. Order Qty
								</Text>
								<Text className='text-gray-900 font-bold text-lg'>
									{product.minimumOrderQuantity} units
								</Text>
							</View>
						</View>
					</View>

					{/* ==================== STOCK & SHIPPING ==================== */}
					<SectionHeader
						icon='cube'
						title='Stock & Shipping'
						iconColor='#F59E0B'
					/>

					{/* Availability */}
					<View className='flex-row items-center mb-4'>
						<AvailabilityBadge status={product.availabilityStatus} large />
						<Text className='text-gray-600 ml-3'>
							{product.stock} units available
						</Text>
					</View>

					<InfoBox
						icon='airplane'
						label='Shipping Information'
						value={product.shippingInformation}
						iconColor='#3B82F6'
					/>

					<InfoBox
						icon='shield-checkmark'
						label='Warranty'
						value={product.warrantyInformation}
						iconColor='#10B981'
					/>

					<InfoBox
						icon='refresh'
						label='Return Policy'
						value={product.returnPolicy}
						iconColor='#8B5CF6'
					/>

					{/* ==================== DIMENSIONS & WEIGHT ==================== */}
					<SectionHeader
						icon='resize'
						title='Dimensions & Weight'
						iconColor='#EC4899'
					/>

					<InfoGrid>
						<GridItem
							label='Width'
							value={product.dimensions.width.toFixed(2)}
							unit='cm'
						/>
						<GridItem
							label='Height'
							value={product.dimensions.height.toFixed(2)}
							unit='cm'
						/>
						<GridItem
							label='Depth'
							value={product.dimensions.depth.toFixed(2)}
							unit='cm'
						/>
						<GridItem
							label='Weight'
							value={product.weight.toFixed(2)}
							unit='kg'
						/>
					</InfoGrid>

					{/* ==================== META DATA ==================== */}
					<SectionHeader icon='code' title='Product Meta' iconColor='#6366F1' />

					<View className='bg-gray-50 rounded-xl p-4 mb-4'>
						<View className='flex-row justify-between mb-3'>
							<View>
								<Text className='text-gray-400 text-xs uppercase mb-1'>
									Barcode
								</Text>
								<Text className='text-gray-900 font-mono'>
									{product.meta.barcode}
								</Text>
							</View>
						</View>

						<View className='flex-row justify-between border-t border-gray-200 pt-3'>
							<View>
								<Text className='text-gray-400 text-xs uppercase mb-1'>
									Created
								</Text>
								<Text className='text-gray-600 text-sm'>
									{new Date(product.meta.createdAt).toLocaleDateString()}
								</Text>
							</View>
							<View>
								<Text className='text-gray-400 text-xs uppercase mb-1'>
									Updated
								</Text>
								<Text className='text-gray-600 text-sm'>
									{new Date(product.meta.updatedAt).toLocaleDateString()}
								</Text>
							</View>
						</View>

						{/* QR Code */}
						{product.meta.qrCode && (
							<View className='mt-4 items-center'>
								<Text className='text-gray-400 text-xs uppercase mb-2'>
									QR Code
								</Text>
								<Image
									source={{ uri: product.meta.qrCode }}
									style={{ width: 100, height: 100 }}
									contentFit='contain'
								/>
							</View>
						)}
					</View>

					{/* ==================== REVIEWS ==================== */}
					<SectionHeader
						icon='chatbubbles'
						title='Reviews'
						iconColor='#F59E0B'
					/>

					{product.reviews.length > 0 ? (
						<View>
							{/* Review Summary */}
							<View className='bg-amber-50 rounded-xl p-4 mb-4 flex-row items-center'>
								<View className='mr-4'>
									<Text className='text-4xl font-bold text-gray-900'>
										{product.rating.toFixed(1)}
									</Text>
									<RatingStars rating={product.rating} size={14} />
								</View>
								<View className='flex-1'>
									<Text className='text-gray-600'>
										Based on {product.reviews.length} reviews
									</Text>
								</View>
							</View>

							{/* Review Cards */}
							{product.reviews.map((review, index) => (
								<ReviewCard key={index} review={review} />
							))}
						</View>
					) : (
						<View className='bg-gray-50 rounded-xl p-6 items-center'>
							<Ionicons name='chatbubble-outline' size={32} color='#9CA3AF' />
							<Text className='text-gray-500 mt-2'>No reviews yet</Text>
						</View>
					)}

					{/* ==================== MEDIA GALLERY ==================== */}
					<SectionHeader icon='images' title='Gallery' iconColor='#6366F1' />

					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						className='mb-4'
						contentContainerStyle={{ paddingRight: 16 }}
					>
						{product.images.map((image, index) => (
							<View key={index} className='mr-3'>
								<Image
									source={{ uri: image }}
									style={{ width: 120, height: 120, borderRadius: 12 }}
									contentFit='cover'
								/>
							</View>
						))}
					</ScrollView>
				</View>
			</ScrollView>

			{/* Bottom Action Bar */}
			<View className='absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 pb-8'>
				<View className='flex-row items-center'>
					<View className='flex-1 mr-4'>
						<Text className='text-gray-400 text-sm'>Total Price</Text>
						<Text className='text-2xl font-bold text-gray-900'>
							${discountedPrice.toFixed(2)}
						</Text>
					</View>

					<Pressable className='flex-1 bg-indigo-600 py-4 rounded-2xl items-center flex-row justify-center active:bg-indigo-700'>
						<Ionicons name='cart-outline' size={20} color='#FFFFFF' />
						<Text className='text-white font-bold text-lg ml-2'>
							Add to Cart
						</Text>
					</Pressable>
				</View>
			</View>
		</>
	)
}
