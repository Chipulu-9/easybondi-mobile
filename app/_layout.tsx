import { Slot } from 'expo-router';
import { ThemeProvider } from '../components/theme-provider';
import { AuthProvider } from '../context/AuthContext';

export default function RootLayout() {
    return (
         <AuthProvider>
            <ThemeProvider>
                <Slot />
            </ThemeProvider>
        </AuthProvider>
    );
}
