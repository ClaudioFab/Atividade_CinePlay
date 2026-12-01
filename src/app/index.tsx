//Importação de recursos
import { StyleSheet, Text, ScrollView } from "react-native";

import Header from "@/components/cinema/header";
import Sessoes from "@/components/cinema/sessoes";
import Footer from "@/components/cinema/footer";

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header />
      <Text style={estilo.servico}>Filmes em cartaz</Text>
      {/* nome, genero, duracao, horario, disponibilidade, */}

      {/*card 1*/}
      <Sessoes
        nome ="bla"
        genero="ble"
        duracao="bli"
        horario="blo"
        disponibilidade="blu"
      />

      <Footer />
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#646a17",
    padding: 20,
  },
  conteudo: {
    padding: 20,
  },
  servico: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginTop: 28,
  },
});
