// constants/styles.js
import { StyleSheet, Dimensions } from 'react-native';

// 🔹 Pega largura e altura da tela
const { width, height } = Dimensions.get('window');

export const GlobalStyles = StyleSheet.create({
  // 📦 Containers
  containerCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerPadding: {
    paddingHorizontal: 24,
  },

  // 🌐 Imagens
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
});

// 🔤 Textos responsivos
export const responsiveTitle = () => ({
  fontSize: width * 0.07, // 7% da largura
  fontWeight: '600',
  marginBottom: height * 0.04,
  textAlign: 'center',
});

export const responsiveLink = () => ({
  fontSize: width * 0.04,
  textAlign: 'center',
  marginTop: height * 0.01,
});

// 📝 Inputs responsivos
export const responsiveInput = () => ({
  width: '100%',
  borderWidth: 1,
  borderRadius: 8,
  paddingHorizontal: 12,
  paddingVertical: height * 0.015,
  marginBottom: height * 0.02,
  fontSize: width * 0.045,
});

// 🔘 Botões responsivos
export const responsiveButton = () => ({
  width: '100%',
  height: height * 0.065,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: height * 0.015,
});

export const responsiveButtonText = () => ({
  fontSize: width * 0.045,
  fontWeight: '600',
});