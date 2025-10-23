import { Stack } from "expo-router";
import 'expo-router/entry'; // Expo Router handles NavigationContainer automatically


export default function RootLayout() {
  return <Stack screenOptions={{headerShown:false}} />;
}
