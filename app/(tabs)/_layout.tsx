import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { Platform, View } from 'react-native'

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: '#6366F1',
				tabBarInactiveTintColor: '#9CA3AF',
				tabBarStyle: {
					backgroundColor: '#FFFFFF',
					borderTopWidth: 1,
					borderTopColor: '#F3F4F6',
					height: Platform.OS === 'ios' ? 88 : 64,
					paddingTop: 8,
					paddingBottom: Platform.OS === 'ios' ? 28 : 8,
					elevation: 0,
					shadowOpacity: 0,
				},
				tabBarLabelStyle: {
					fontWeight: '600',
					fontSize: 11,
				},
				headerStyle: {
					backgroundColor: '#FFFFFF',
					elevation: 0,
					shadowOpacity: 0,
					borderBottomWidth: 1,
					borderBottomColor: '#F3F4F6',
				},
				headerTitleStyle: {
					fontWeight: 'bold',
					fontSize: 18,
					color: '#111827',
				},
				headerTitleAlign: 'center',
			}}
		>
			<Tabs.Screen
				name='index'
				options={{
					title: 'Home',
					headerTitle: 'Shoply',
					tabBarIcon: ({ color, focused }) => (
						<View className={focused ? 'scale-110' : ''}>
							<Ionicons
								name={focused ? 'home' : 'home-outline'}
								size={24}
								color={color}
							/>
						</View>
					),
				}}
			/>
			<Tabs.Screen
				name='search'
				options={{
					title: 'Search',
					headerTitle: 'Search Products',
					tabBarIcon: ({ color, focused }) => (
						<View className={focused ? 'scale-110' : ''}>
							<Ionicons
								name={focused ? 'search' : 'search-outline'}
								size={24}
								color={color}
							/>
						</View>
					),
				}}
			/>
			<Tabs.Screen
				name='favorites'
				options={{
					title: 'Favorites',
					headerTitle: 'Saved Items',
					tabBarIcon: ({ color, focused }) => (
						<View className={focused ? 'scale-110' : ''}>
							<Ionicons
								name={focused ? 'heart' : 'heart-outline'}
								size={24}
								color={color}
							/>
						</View>
					),
				}}
			/>
		</Tabs>
	)
}
