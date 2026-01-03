import { View, Text, TextInput, Button } from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  return (
    <View style={{ padding: 24 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput placeholder="Email" style={{ borderWidth: 1, marginBottom: 12 }} />
      <TextInput placeholder="Password" secureTextEntry style={{ borderWidth: 1, marginBottom: 12 }} />

      <Button title="Login" onPress={() => router.replace('/home')} />
    </View>
  );
}
