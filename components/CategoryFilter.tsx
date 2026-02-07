import { Ionicons } from '@expo/vector-icons'
import React, { memo, useCallback } from 'react'
import { Pressable, ScrollView, Text } from 'react-native'
import { CategoriesResponse } from '../types/product'

interface CategoryFilterProps {
	categories: CategoriesResponse[]
	selectedCategory: string | null
	onSelectCategory: (category: string | null) => void
}

function CategoryFilterComponent({
	categories,
	selectedCategory,
	onSelectCategory,
}: CategoryFilterProps) {
	const handlePress = useCallback(
		(slug: string | null) => {
			onSelectCategory(slug)
		},
		[onSelectCategory],
	)

	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			className='py-2'
			contentContainerStyle={{ paddingHorizontal: 12 }}
		>
			{/* All Category */}
			<Pressable
				onPress={() => handlePress(null)}
				className={`mr-2 px-4 py-2 rounded-full flex-row items-center ${
					selectedCategory === null ? 'bg-indigo-600' : 'bg-gray-100'
				}`}
			>
				<Ionicons
					name='grid-outline'
					size={14}
					color={selectedCategory === null ? '#FFFFFF' : '#6B7280'}
				/>
				<Text
					className={`ml-1.5 font-medium ${
						selectedCategory === null ? 'text-white' : 'text-gray-600'
					}`}
				>
					All
				</Text>
			</Pressable>

			{/* Category Items */}
			{categories.map(category => (
				<Pressable
					key={category.slug}
					onPress={() => handlePress(category.slug)}
					className={`mr-2 px-4 py-2 rounded-full ${
						selectedCategory === category.slug ? 'bg-indigo-600' : 'bg-gray-100'
					}`}
				>
					<Text
						className={`font-medium capitalize ${
							selectedCategory === category.slug
								? 'text-white'
								: 'text-gray-600'
						}`}
					>
						{category.name}
					</Text>
				</Pressable>
			))}
		</ScrollView>
	)
}

export const CategoryFilter = memo(CategoryFilterComponent)
