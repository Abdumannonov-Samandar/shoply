import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import React, { memo, useCallback, useRef, useState } from 'react'
import {
	Dimensions,
	FlatList,
	NativeScrollEvent,
	NativeSyntheticEvent,
	Pressable,
	View,
} from 'react-native'

interface ImageCarouselProps {
	images: string[]
	thumbnail: string
}

const { width } = Dimensions.get('window')
const IMAGE_HEIGHT = 350

function ImageCarouselComponent({ images, thumbnail }: ImageCarouselProps) {
	const [activeIndex, setActiveIndex] = useState(0)
	const flatListRef = useRef<FlatList<string>>(null)

	// Use images array, fallback to thumbnail if empty
	const displayImages = images.length > 0 ? images : [thumbnail]

	const handleScroll = useCallback(
		(event: NativeSyntheticEvent<NativeScrollEvent>) => {
			const slideWidth = event.nativeEvent.layoutMeasurement.width
			const offset = event.nativeEvent.contentOffset.x
			const index = Math.round(offset / slideWidth)
			setActiveIndex(index)
		},
		[],
	)

	const goToPrevious = useCallback(() => {
		if (activeIndex > 0) {
			flatListRef.current?.scrollToIndex({
				index: activeIndex - 1,
				animated: true,
			})
		}
	}, [activeIndex])

	const goToNext = useCallback(() => {
		if (activeIndex < displayImages.length - 1) {
			flatListRef.current?.scrollToIndex({
				index: activeIndex + 1,
				animated: true,
			})
		}
	}, [activeIndex, displayImages.length])

	const renderImage = useCallback(
		({ item }: { item: string }) => (
			<View style={{ width }}>
				<Image
					source={{ uri: item }}
					style={{ width, height: IMAGE_HEIGHT }}
					contentFit='contain'
					transition={200}
				/>
			</View>
		),
		[],
	)

	const keyExtractor = useCallback(
		(item: string, index: number) => `${item}-${index}`,
		[],
	)

	return (
		<View className='relative bg-gray-50'>
			<FlatList
				ref={flatListRef}
				data={displayImages}
				renderItem={renderImage}
				keyExtractor={keyExtractor}
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				onScroll={handleScroll}
				scrollEventThrottle={16}
				getItemLayout={(_, index) => ({
					length: width,
					offset: width * index,
					index,
				})}
			/>

			{/* Navigation Arrows */}
			{displayImages.length > 1 && (
				<>
					{activeIndex > 0 && (
						<Pressable
							onPress={goToPrevious}
							className='absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 p-2 rounded-full'
						>
							<Ionicons name='chevron-back' size={24} color='#FFFFFF' />
						</Pressable>
					)}

					{activeIndex < displayImages.length - 1 && (
						<Pressable
							onPress={goToNext}
							className='absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 p-2 rounded-full'
						>
							<Ionicons name='chevron-forward' size={24} color='#FFFFFF' />
						</Pressable>
					)}
				</>
			)}

			{/* Pagination Dots */}
			{displayImages.length > 1 && (
				<View className='absolute bottom-4 left-0 right-0 flex-row justify-center'>
					{displayImages.map((_, index) => (
						<View
							key={index}
							className={`w-2 h-2 rounded-full mx-1 ${
								index === activeIndex ? 'bg-indigo-600' : 'bg-gray-300'
							}`}
						/>
					))}
				</View>
			)}

			{/* Image Counter */}
			<View className='absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-full'>
				<View className='flex-row items-center'>
					<Ionicons name='images-outline' size={14} color='#FFFFFF' />
					<View className='ml-1.5'>
						<View className='flex-row'>
							<View>
								<View className='text-white text-xs font-medium'>
									{/* Using nested Views with Text for proper rendering */}
								</View>
							</View>
						</View>
					</View>
				</View>
			</View>
		</View>
	)
}

export const ImageCarousel = memo(ImageCarouselComponent)
