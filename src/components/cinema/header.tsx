import { StyleSheet, Text, View } from "react-native";

import Images from "@/components/cinema/images";

export default function Header() {
  return (
    <View style={estilo.container}>

      {/* exemplo */}
      <Images endereco={require("@/assets/images/cineLogo.png")} />
      <Text style={estilo.titulo}>CinePlay</Text>

      <Text style={estilo.subtitulo}>Sua melhor experiência em cinema!</Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    paddingBottom: 20,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00FF41",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E6FFE9",
  },
  subtitulo: {
    fontSize: 14,
    color: "#80FF9E",
    marginTop: 8,
    textAlign: "center",
  },
});
