import { StyleSheet, Text, View } from "react-native";

import Images from "@/components/cinema/images";

export default function Header() {
  return (
    <View style={estilo.container}>
      <Images endereco={require('@/assets/images/pipoca.png')} />
      <Text style={estilo.titulo}>CinePlay</Text>

      <Text style={estilo.subtitulo}>Emoção em cartaz!</Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    backgroundColor: "#df3131",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: '#000000',
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    
  },
  subtitulo: {
    fontSize: 14,
    color: "#ffffff",
    marginTop: 8,
    textAlign: "center",
  },
});