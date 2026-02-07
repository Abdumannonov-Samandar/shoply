import { Ionicons } from '@expo/vector-icons'
import React, { memo, useCallback } from 'react'
import { Pressable, TextInput, View } from 'react-native'

interface SearchBarProps {
	value: string
	onChangeText: (text: string) => void
	onSearch: () => void
	placeholder?: string
}

function SearchBarComponent({
	value,
	onChangeText,
	onSearch,
	placeholder = 'Search products...',
}: SearchBarProps) {
	const handleClear = useCallback(() => {
		onChangeText('')
	}, [onChangeText])

	return (
		<View className='flex-row items-center bg-gray-100 rounded-2xl px-4 py-3'>
			<Ionicons name='search' size={20} color='#9CA3AF' />
			<TextInput
				value={value}
				onChangeText={onChangeText}
				onSubmitEditing={onSearch}
				placeholder={placeholder}
				placeholderTextColor='#9CA3AF'
				className='flex-1 ml-3 text-gray-900 text-base'
				returnKeyType='search'
				autoCapitalize='none'
				autoCorrect={false}
			/>
			{value.length > 0 && (
				<Pressable onPress={handleClear} className='p-1'>
					<Ionicons name='close-circle' size={20} color='#9CA3AF' />
				</Pressable>
			)}
		</View>
	)
}

export const SearchBar = memo(SearchBarComponent)
