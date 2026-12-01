import { StyleSheet, Text } from "react-native";

import Images from "@/components/cinema/images";

//agrupar os elementos com tags vazias <> e </>
export default function Footer() {
  return (
    <>
      <Images endereco={require('@/assets/images/pipoca.png')} />
      <Text style={estilo.texto}>
        Wayne Corp - Gotham LTDA®
      </Text>
    </>
  );
}

const estilo = StyleSheet.create({
  texto: {
    fontSize: 12,
    color: "white",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 16,
  },
});