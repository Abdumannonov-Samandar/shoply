import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import './global.css'

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
	useEffect(() => {
		// Hide splash screen after app is ready
		SplashScreen.hideAsync()
	}, [])

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<StatusBar style='dark' />
			<Stack
				screenOptions={{
					headerShown: false,
					animation: 'slide_from_right',
					contentStyle: { backgroundColor: '#FFFFFF' },
				}}
			>
				<Stack.Screen name='(tabs)' options={{ headerShown: false }} />
				<Stack.Screen
					name='product/[id]'
					options={{
						headerShown: true,
						headerTransparent: true,
						headerTitle: '',
						headerBackTitle: 'Back',
						animation: 'slide_from_bottom',
					}}
				/>
			</Stack>
		</GestureHandlerRootView>
	)
}
