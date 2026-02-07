import React, { memo, useEffect, useRef } from 'react'
import { Animated, Dimensions, View } from 'react-native'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 32) / 2 - 8

interface SkeletonProps {
	width?: number | string
	height?: number
	borderRadius?: number
	style?: object
}

function SkeletonComponent({
	width: w = '100%',
	height: h = 20,
	borderRadius = 8,
	style,
}: SkeletonProps) {
	const animatedValue = useRef(new Animated.Value(0)).current

	useEffect(() => {
		const animation = Animated.loop(
			Animated.sequence([
				Animated.timing(animatedValue, {
					toValue: 1,
					duration: 1000,
					useNativeDriver: true,
				}),
				Animated.timing(animatedValue, {
					toValue: 0,
					duration: 1000,
					useNativeDriver: true,
				}),
			]),
		)

		animation.start()

		return () => animation.stop()
	}, [animatedValue])

	const opacity = animatedValue.interpolate({
		inputRange: [0, 1],
		outputRange: [0.3, 0.7],
	})

	return (
		<Animated.View
			style={[
				{
					width: w,
					height: h,
					borderRadius,
					backgroundColor: '#E5E7EB',
					opacity,
				},
				style,
			]}
		/>
	)
}

export const Skeleton = memo(SkeletonComponent)

// Product Card Skeleton
function ProductCardSkeletonComponent() {
	return (
		<View
			className='flex-1 m-1.5 bg-white rounded-2xl overflow-hidden border border-gray-100'
			style={{ maxWidth: '48%', width: CARD_WIDTH }}
		>
			{/* Image */}
			<Skeleton width='100%' height={160} borderRadius={0} />

			{/* Content */}
			<View className='p-3'>
				{/* Category */}
				<Skeleton width={60} height={12} style={{ marginBottom: 8 }} />

				{/* Title */}
				<Skeleton width='100%' height={16} style={{ marginBottom: 4 }} />
				<Skeleton width='80%' height={16} style={{ marginBottom: 12 }} />

				{/* Rating */}
				<Skeleton width={80} height={12} style={{ marginBottom: 12 }} />

				{/* Price */}
				<Skeleton width={70} height={20} style={{ marginBottom: 8 }} />

				{/* Badge */}
				<Skeleton width={60} height={20} borderRadius={10} />
			</View>
		</View>
	)
}

export const ProductCardSkeleton = memo(ProductCardSkeletonComponent)

// Product Grid Skeleton
function ProductGridSkeletonComponent({ count = 6 }: { count?: number }) {
	return (
		<View className='flex-row flex-wrap px-2 pt-2'>
			{Array.from({ length: count }).map((_, index) => (
				<ProductCardSkeleton key={index} />
			))}
		</View>
	)
}

export const ProductGridSkeleton = memo(ProductGridSkeletonComponent)

// Product Detail Skeleton
function ProductDetailSkeletonComponent() {
	return (
		<View className='flex-1 bg-white'>
			{/* Image */}
			<Skeleton width='100%' height={350} borderRadius={0} />

			<View className='p-4'>
				{/* Badge */}
				<Skeleton
					width={80}
					height={24}
					borderRadius={12}
					style={{ marginBottom: 12 }}
				/>

				{/* Title */}
				<Skeleton width='90%' height={28} style={{ marginBottom: 8 }} />

				{/* Price */}
				<Skeleton width={120} height={32} style={{ marginBottom: 16 }} />

				{/* Rating */}
				<Skeleton width={160} height={20} style={{ marginBottom: 24 }} />

				{/* Description */}
				<Skeleton width='100%' height={16} style={{ marginBottom: 6 }} />
				<Skeleton width='100%' height={16} style={{ marginBottom: 6 }} />
				<Skeleton width='80%' height={16} style={{ marginBottom: 24 }} />

				{/* Info boxes */}
				<View className='flex-row mb-4'>
					<Skeleton width='48%' height={80} style={{ marginRight: 8 }} />
					<Skeleton width='48%' height={80} />
				</View>

				<Skeleton width='100%' height={100} style={{ marginBottom: 16 }} />
				<Skeleton width='100%' height={100} />
			</View>
		</View>
	)
}

export const ProductDetailSkeleton = memo(ProductDetailSkeletonComponent)
