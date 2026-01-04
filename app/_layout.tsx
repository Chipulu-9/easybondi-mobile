import { Slot } from 'expo-router';
import { ThemeProvider } from '../components/theme-provider';

export default function RootLayout() {
    return (
        <ThemeProvider>
            <Slot />
        </ThemeProvider>
    );
}
