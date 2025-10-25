import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Button, StyleSheet, TextInput } from 'react-native';
import { useAuth } from './auth';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { signIn, loading } = useAuth();

  const navigation = useNavigation();

  const handleSubmit = async () => {
    setError(null);
    try {
      await signIn(email, password);
    } catch (err: any) {
      // mostrar mensaje enviado desde el provider
      setError(err?.message ?? 'Error al iniciar sesión');
    }
  };

  // Asegurar que el header muestre 'Login'
  useEffect(() => {
    try {
      // setOptions existe cuando la pantalla está dentro de un Stack
      navigation.setOptions?.({ title: 'Login', headerTitle: 'Login' });
    } catch {
      // si falla, simplemente no hacemos nada
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Iniciar sesión</ThemedText>
      <TextInput
        placeholder="Email"
        placeholderTextColor="#FFFFFF99"
        value={email}
        onChangeText={setEmail}
        style={[styles.input, styles.inputText]}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#FFFFFF99"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={[styles.input, styles.inputText]}
      />

      {error ? <ThemedText style={styles.error}>{error}</ThemedText> : null}

      {loading ? (
        <ActivityIndicator />
      ) : (
        <Button title="Entrar" onPress={handleSubmit} />
      )}
    </ThemedView>
  );
}

// Set static screen options for expo-router / react-navigation
export const options = {
  title: 'Login',
};



const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  input: { borderWidth: 1, borderRadius: 6, padding: 10, marginVertical: 8 },
  inputText: { color: '#FFFFFF' },
  error: { color: 'red', marginBottom: 8 },
});

