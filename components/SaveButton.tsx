import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import React, { memo, useCallback } from 'react'
import { Pressable } from 'react-native'
import { useSavedStore } from '../store/savedStore'
import { Product } from '../types/product'

interface SaveButtonProps {
	product: Product
	size?: 'small' | 'medium' | 'large'
}

function SaveButtonComponent({ product, size = 'medium' }: SaveButtonProps) {
	const { addToSaved, removeFromSaved, isSaved } = useSavedStore()
	const saved = isSaved(product.id)

	const sizeConfig = {
		small: { iconSize: 18, padding: 'p-1.5' },
		medium: { iconSize: 22, padding: 'p-2' },
		large: { iconSize: 26, padding: 'p-2.5' },
	}

	const { iconSize, padding } = sizeConfig[size]

	const handlePress = useCallback(() => {
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
		if (saved) {
			removeFromSaved(product.id)
		} else {
			addToSaved(product)
		}
	}, [saved, product, addToSaved, removeFromSaved])

	return (
		<Pressable
			onPress={handlePress}
			className={`${padding} rounded-full ${
				saved ? 'bg-red-50' : 'bg-white/90'
			} shadow-sm`}
			style={{ elevation: 2 }}
		>
			<Ionicons
				name={saved ? 'heart' : 'heart-outline'}
				size={iconSize}
				color={saved ? '#EF4444' : '#6B7280'}
			/>
		</Pressable>
	)
}

export const SaveButton = memo(SaveButtonComponent)
