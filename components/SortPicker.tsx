import { Ionicons } from '@expo/vector-icons'
import React, { memo, useCallback, useState } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { SortOption } from '../types/product'

interface SortPickerProps {
	value: SortOption
	onChange: (value: SortOption) => void
}

const sortOptions: {
	value: SortOption
	label: string
	icon: keyof typeof Ionicons.glyphMap
}[] = [
	{ value: 'none', label: 'Default', icon: 'apps-outline' },
	{ value: 'price-asc', label: 'Price: Low to High', icon: 'trending-up' },
	{ value: 'price-desc', label: 'Price: High to Low', icon: 'trending-down' },
	{ value: 'rating-asc', label: 'Rating: Low to High', icon: 'star-outline' },
	{ value: 'rating-desc', label: 'Rating: High to Low', icon: 'star' },
]

function SortPickerComponent({ value, onChange }: SortPickerProps) {
	const [visible, setVisible] = useState(false)

	const handleSelect = useCallback(
		(option: SortOption) => {
			onChange(option)
			setVisible(false)
		},
		[onChange],
	)

	return (
		<>
			<Pressable
				onPress={() => setVisible(true)}
				className='flex-row items-center bg-gray-100 px-3 py-2 rounded-xl'
			>
				<Ionicons name='swap-vertical' size={16} color='#6B7280' />
				<Text className='text-gray-600 ml-2 font-medium'>Sort</Text>
			</Pressable>

			<Modal
				visible={visible}
				transparent
				animationType='fade'
				onRequestClose={() => setVisible(false)}
			>
				<Pressable
					className='flex-1 bg-black/50 justify-end'
					onPress={() => setVisible(false)}
				>
					<Pressable
						className='bg-white rounded-t-3xl pt-4 pb-8'
						onPress={e => e.stopPropagation()}
					>
						{/* Header */}
						<View className='flex-row items-center justify-between px-6 pb-4 border-b border-gray-100'>
							<Text className='text-xl font-bold text-gray-900'>Sort By</Text>
							<Pressable onPress={() => setVisible(false)} className='p-1'>
								<Ionicons name='close' size={24} color='#9CA3AF' />
							</Pressable>
						</View>

						{/* Options */}
						<View className='pt-4 px-4'>
							{sortOptions.map(option => (
								<Pressable
									key={option.value}
									onPress={() => handleSelect(option.value)}
									className={`flex-row items-center px-4 py-4 rounded-xl mb-2 ${
										value === option.value ? 'bg-indigo-50' : 'bg-gray-50'
									}`}
								>
									<View
										className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
											value === option.value ? 'bg-indigo-100' : 'bg-gray-200'
										}`}
									>
										<Ionicons
											name={option.icon}
											size={18}
											color={value === option.value ? '#6366F1' : '#6B7280'}
										/>
									</View>
									<Text
										className={`flex-1 font-medium ${
											value === option.value
												? 'text-indigo-600'
												: 'text-gray-700'
										}`}
									>
										{option.label}
									</Text>
									{value === option.value && (
										<Ionicons
											name='checkmark-circle'
											size={22}
											color='#6366F1'
										/>
									)}
								</Pressable>
							))}
						</View>
					</Pressable>
				</Pressable>
			</Modal>
		</>
	)
}

export const SortPicker = memo(SortPickerComponent)
