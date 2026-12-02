import { StyleSheet, Text } from "react-native";

import Images from "@/components/cinema/images";

//agrupar os elementos com tags vazias <> e </>
export default function Footer() {
  return (
    <>
      <Images endereco={require('@/assets/images/cineFundo.png')} />
      <Text style={estilo.texto}>
        CinePlay - Cinema LTDA®
      </Text>
    </>
  );
}

const estilo = StyleSheet.create({
  texto: {
    fontSize: 12,
    color: "#80FF9E",
    textAlign: "center",
    marginTop: 2,
    marginBottom: 16,
  },
});