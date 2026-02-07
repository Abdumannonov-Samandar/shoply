import { Ionicons } from '@expo/vector-icons'
import React, { memo, ReactNode } from 'react'
import { Text, View } from 'react-native'

interface InfoBoxProps {
	icon: keyof typeof Ionicons.glyphMap
	label: string
	value: string
	iconColor?: string
}

function InfoBoxComponent({
	icon,
	label,
	value,
	iconColor = '#6366F1',
}: InfoBoxProps) {
	return (
		<View className='flex-row items-center bg-gray-50 rounded-xl p-3 mb-2'>
			<View
				className='w-10 h-10 rounded-lg items-center justify-center mr-3'
				style={{ backgroundColor: `${iconColor}15` }}
			>
				<Ionicons name={icon} size={20} color={iconColor} />
			</View>
			<View className='flex-1'>
				<Text className='text-gray-400 text-xs uppercase tracking-wide'>
					{label}
				</Text>
				<Text className='text-gray-900 font-semibold' numberOfLines={2}>
					{value}
				</Text>
			</View>
		</View>
	)
}

export const InfoBox = memo(InfoBoxComponent)

// Section Header
interface SectionHeaderProps {
	icon: keyof typeof Ionicons.glyphMap
	title: string
	iconColor?: string
}

function SectionHeaderComponent({
	icon,
	title,
	iconColor = '#6366F1',
}: SectionHeaderProps) {
	return (
		<View className='flex-row items-center mb-3 mt-4'>
			<View
				className='w-8 h-8 rounded-lg items-center justify-center mr-2'
				style={{ backgroundColor: `${iconColor}15` }}
			>
				<Ionicons name={icon} size={16} color={iconColor} />
			</View>
			<Text className='text-gray-900 font-bold text-lg'>{title}</Text>
		</View>
	)
}

export const SectionHeader = memo(SectionHeaderComponent)

// Info Grid (for dimensions, etc.)
interface InfoGridProps {
	children: ReactNode
}

function InfoGridComponent({ children }: InfoGridProps) {
	return <View className='flex-row flex-wrap -mx-1'>{children}</View>
}

export const InfoGrid = memo(InfoGridComponent)

// Grid Item
interface GridItemProps {
	label: string
	value: string
	unit?: string
}

function GridItemComponent({ label, value, unit = '' }: GridItemProps) {
	return (
		<View className='w-1/2 px-1 mb-2'>
			<View className='bg-gray-50 rounded-xl p-3'>
				<Text className='text-gray-400 text-xs uppercase tracking-wide mb-1'>
					{label}
				</Text>
				<Text className='text-gray-900 font-bold text-lg'>
					{value}
					{unit && (
						<Text className='text-gray-400 text-sm font-normal'> {unit}</Text>
					)}
				</Text>
			</View>
		</View>
	)
}

export const GridItem = memo(GridItemComponent)
