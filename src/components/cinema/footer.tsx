import { StyleSheet, Text } from "react-native";

import Images from "@/components/cinema/images";

//agrupar os elementos com tags vazias <> e </>
export default function Footer() {
  return (
    <>
      <Images endereco={require('@/assets/images/cineFundo.png')} />

      <Text style={estilo.texto1}>CinePlay - Cinema LTDA®</Text>

      <Text style={estilo.texto2}>Contato: contato@cineplay.com</Text>

      <Text style={estilo.texto2}>© 2026 - Todos os direitos reservados</Text>
    </>
  );
}

const estilo = StyleSheet.create({
  texto1: {
    fontSize: 12,
    color: "#80FF9E",
    textAlign: "center",
    marginTop: 2,
    fontWeight: "bold",
    marginBottom: 16,
  },
  texto2: {
    fontSize: 12,
    color: "#80FF9E",
    textAlign: "center",
    marginTop: 2,
    marginBottom: 5,
  },
});