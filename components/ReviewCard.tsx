import { Ionicons } from '@expo/vector-icons'
import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { Review } from '../types/product'
import { RatingStars } from './RatingStars'

interface ReviewCardProps {
	review: Review
}

function ReviewCardComponent({ review }: ReviewCardProps) {
	const formatDate = (dateString: string): string => {
		const date = new Date(dateString)
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		})
	}

	return (
		<View className='bg-white rounded-xl p-4 border border-gray-100 mb-3'>
			{/* Header */}
			<View className='flex-row items-center justify-between mb-3'>
				<View className='flex-row items-center flex-1'>
					{/* Avatar */}
					<View className='w-10 h-10 rounded-full bg-indigo-100 items-center justify-center mr-3'>
						<Text className='text-indigo-600 font-bold text-sm'>
							{review.reviewerName.charAt(0).toUpperCase()}
						</Text>
					</View>

					<View className='flex-1'>
						<Text className='text-gray-900 font-semibold' numberOfLines={1}>
							{review.reviewerName}
						</Text>
						<Text className='text-gray-400 text-xs' numberOfLines={1}>
							{review.reviewerEmail}
						</Text>
					</View>
				</View>

				{/* Date */}
				<View className='flex-row items-center'>
					<Ionicons name='calendar-outline' size={12} color='#9CA3AF' />
					<Text className='text-gray-400 text-xs ml-1'>
						{formatDate(review.date)}
					</Text>
				</View>
			</View>

			{/* Rating */}
			<View className='mb-3'>
				<RatingStars rating={review.rating} size={14} showLabel />
			</View>

			{/* Comment */}
			<Text className='text-gray-600 leading-5'>{review.comment}</Text>
		</View>
	)
}

export const ReviewCard = memo(ReviewCardComponent)
