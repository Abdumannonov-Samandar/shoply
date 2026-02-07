import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import React, { memo } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Product } from '../types/product'
import { SaveButton } from './SaveButton'

interface ProductCardProps {
	product: Product
}

// Placeholder blur hash for loading state
const blurhash = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4'

function ProductCardComponent({ product }: ProductCardProps) {
	const discountedPrice = product.price * (1 - product.discountPercentage / 100)
	const savings = product.price - discountedPrice

	const handlePress = () => {
		router.push({
			pathname: '/product/[id]',
			params: { id: product.id.toString() },
		})
	}

	// Get availability status color and icon
	const getAvailabilityConfig = () => {
		switch (product.availabilityStatus) {
			case 'In Stock':
				return {
					color: '#10B981',
					bgColor: 'bg-emerald-50',
					icon: 'checkmark-circle' as const,
				}
			case 'Low Stock':
				return {
					color: '#F59E0B',
					bgColor: 'bg-amber-50',
					icon: 'alert-circle' as const,
				}
			case 'Out of Stock':
				return {
					color: '#EF4444',
					bgColor: 'bg-red-50',
					icon: 'close-circle' as const,
				}
			default:
				return {
					color: '#6B7280',
					bgColor: 'bg-gray-50',
					icon: 'help-circle' as const,
				}
		}
	}

	const availConfig = getAvailabilityConfig()

	return (
		<Pressable
			onPress={handlePress}
			className='flex-1 m-1.5 bg-white rounded-2xl overflow-hidden border border-gray-100'
			style={{
				maxWidth: '48%',
				shadowColor: '#000',
				shadowOffset: { width: 0, height: 2 },
				shadowOpacity: 0.08,
				shadowRadius: 8,
				elevation: 3,
			}}
		>
			{/* Image Container */}
			<View className='relative bg-gray-50'>
				<Image
					source={{ uri: product.thumbnail }}
					className='w-full h-44'
					contentFit='cover'
					transition={200}
					placeholder={blurhash}
				/>

				{/* Top Row Badges */}
				<View className='absolute top-0 left-0 right-0 flex-row justify-between p-2'>
					{/* Discount Badge */}
					{product.discountPercentage > 0 ? (
						<View className='bg-red-500 px-2 py-1 rounded-lg flex-row items-center'>
							<Ionicons name='pricetag' size={10} color='#FFFFFF' />
							<Text className='text-white text-xs font-bold ml-1'>
								-{Math.round(product.discountPercentage)}%
							</Text>
						</View>
					) : (
						<View />
					)}

					{/* Save Button */}
					<SaveButton product={product} size='small' />
				</View>

				{/* Rating Badge */}
				<View className='absolute bottom-2 left-2 bg-black/70 px-2 py-1 rounded-lg flex-row items-center'>
					<Ionicons name='star' size={12} color='#FBBF24' />
					<Text className='text-white text-xs font-semibold ml-1'>
						{product.rating.toFixed(1)}
					</Text>
					<Text className='text-white/60 text-xs ml-1'>
						({product.reviews.length})
					</Text>
				</View>

				{/* Stock Count Badge */}
				{product.stock <= 10 && product.stock > 0 && (
					<View className='absolute bottom-2 right-2 bg-amber-500 px-2 py-1 rounded-lg'>
						<Text className='text-white text-xs font-semibold'>
							Only {product.stock} left
						</Text>
					</View>
				)}
			</View>

			{/* Content */}
			<View className='p-3'>
				{/* Brand & Category Row */}
				<View className='flex-row items-center justify-between mb-1.5'>
					{product.brand ? (
						<Text
							className='text-xs text-indigo-600 font-semibold uppercase'
							numberOfLines={1}
						>
							{product.brand}
						</Text>
					) : (
						<Text
							className='text-xs text-gray-400 font-medium uppercase'
							numberOfLines={1}
						>
							{product.category}
						</Text>
					)}
				</View>

				{/* Title */}
				<Text
					className='text-sm font-bold text-gray-900 mb-2 leading-5'
					numberOfLines={2}
				>
					{product.title}
				</Text>

				{/* Price Section */}
				<View className='mb-2'>
					<View className='flex-row items-baseline'>
						<Text className='text-xl font-extrabold text-gray-900'>
							${discountedPrice.toFixed(2)}
						</Text>
						{product.discountPercentage > 0 && (
							<Text className='text-sm text-gray-400 line-through ml-2'>
								${product.price.toFixed(2)}
							</Text>
						)}
					</View>
					{product.discountPercentage > 0 && (
						<Text className='text-xs text-emerald-600 font-medium mt-0.5'>
							Save ${savings.toFixed(2)}
						</Text>
					)}
				</View>

				{/* Availability & Shipping Row */}
				<View className='flex-row items-center justify-between'>
					<View
						className={`flex-row items-center px-2 py-1 rounded-md ${availConfig.bgColor}`}
					>
						<Ionicons
							name={availConfig.icon}
							size={12}
							color={availConfig.color}
						/>
						<Text
							className='text-xs font-medium ml-1'
							style={{ color: availConfig.color }}
						>
							{product.availabilityStatus}
						</Text>
					</View>

					{/* Free Shipping Indicator */}
					{product.shippingInformation?.toLowerCase().includes('free') && (
						<View className='flex-row items-center'>
							<Ionicons name='car-outline' size={12} color='#6366F1' />
							<Text className='text-xs text-indigo-600 font-medium ml-0.5'>
								Free
							</Text>
						</View>
					)}
				</View>

				{/* Tags Preview */}
				{product.tags.length > 0 && (
					<View className='flex-row flex-wrap mt-2 -mx-0.5'>
						{product.tags.slice(0, 2).map((tag, index) => (
							<View
								key={index}
								className='bg-gray-100 px-1.5 py-0.5 rounded mx-0.5 mb-1'
							>
								<Text className='text-xs text-gray-500'>#{tag}</Text>
							</View>
						))}
						{product.tags.length > 2 && (
							<View className='bg-gray-100 px-1.5 py-0.5 rounded mx-0.5'>
								<Text className='text-xs text-gray-400'>
									+{product.tags.length - 2}
								</Text>
							</View>
						)}
					</View>
				)}
			</View>
		</Pressable>
	)
}

export const ProductCard = memo(ProductCardComponent)
