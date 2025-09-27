import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { GlobalStyles, responsiveTitle, responsiveInput, responsiveButton, responsiveButtonText, responsiveLink } from '@/constants/styles';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { auth } from '../../src/firebase/firebaseConfig'; // <- seu firebase.js
import { sendPasswordResetEmail } from 'firebase/auth';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const [email, setEmail] = useState('');

  const handleReset = async () => {
    if (!email) {
      Alert.alert('Erro', 'Digite seu email.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert('Sucesso', `Link de redefinição enviado para: ${email}`);
      router.back(); // volta para login
    } catch (error) {
      console.log('Firebase reset error:', error.code);
      switch (error.code) {
        case 'auth/user-not-found':
          Alert.alert('Erro', 'Usuário não encontrado. Verifique seu email.');
          break;
        case 'auth/invalid-email':
          Alert.alert('Erro', 'Email inválido. Digite um email correto.');
          break;
        default:
          Alert.alert('Erro', 'Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  };

  return (
    <View style={[GlobalStyles.containerCenter, GlobalStyles.containerPadding, { backgroundColor: theme.background }]}>
      <Text style={[responsiveTitle(), { color: theme.text }]}>Esqueci minha senha</Text>

      <TextInput
        style={[responsiveInput(), { color: theme.text, borderColor: theme.icon }]}
        placeholder="Digite seu email"
        placeholderTextColor={theme.icon}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity onPress={handleReset} style={[responsiveButton(), { backgroundColor: theme.tint }]}>
        <Text style={[responsiveButtonText(), { color: theme.background }]}>Enviar link</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={[responsiveLink(), { color: theme.tint }]}>Voltar ao login</Text>
      </TouchableOpacity>
    </View>
  );
}