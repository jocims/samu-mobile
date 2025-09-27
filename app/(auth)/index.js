import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { GlobalStyles, responsiveTitle, responsiveInput, responsiveButton, responsiveButtonText, responsiveLink } from '@/constants/styles';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { auth } from '../../src/firebase/firebaseConfig'; // <- seu firebase.js
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Validar campos antes de enviar
  const validateInputs = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!email || !emailRegex.test(email)) {
      Alert.alert('Erro', 'Por favor, digite um email válido.');
      return false;
    }
    if (!password || password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres.');
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (!validateInputs()) return;

    try {
      const response = await auth.signInWithEmailAndPassword(email, password);
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      router.replace('/(tabs)');
    } catch (error) {
      console.log('Firebase login error:', error.code);
      switch (error.code) {
        case 'auth/user-not-found':
          Alert.alert('Erro', 'Usuário não encontrado. Verifique seu email.');
          break;
        case 'auth/invalid-email':
          Alert.alert('Erro', 'Email inválido. Digite um email correto.');
          break;
        case 'auth/wrong-password':
          Alert.alert('Erro', 'Senha incorreta. Verifique sua senha.');
          break;
        case 'auth/invalid-credential':
          Alert.alert('Erro', 'Email ou senha incorretos. Verifique suas credenciais.');
          break;
        default:
          Alert.alert('Erro', 'Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  };

  return (
    <View style={[GlobalStyles.containerCenter, GlobalStyles.containerPadding, { backgroundColor: theme.background }]}>
      <Text style={[responsiveTitle(), { color: theme.text }]}>Bem-vindo</Text>

      <TextInput
        style={[responsiveInput(), { color: theme.text, borderColor: theme.icon }]}
        placeholder="Email"
        placeholderTextColor={theme.icon}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={[responsiveInput(), { color: theme.text, borderColor: theme.icon }]}
        placeholder="Senha"
        placeholderTextColor={theme.icon}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={handleLogin} style={[responsiveButton(), { backgroundColor: theme.tint }]}>
        <Text style={[responsiveButtonText(), { color: theme.background }]}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/forgot-password')}>
        <Text style={[responsiveLink(), { color: theme.tint }]}>Esqueci minha senha</Text>
      </TouchableOpacity>
    </View>
  );
}