import { Header } from '@react-navigation/elements';
import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} >
      <Stack.Screen name="index"/>
    </Stack>
  );
}
