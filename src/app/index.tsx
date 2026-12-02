//Importação de recursos
import { StyleSheet, Text, ScrollView } from "react-native";

import Header from "@/components/cinema/header";
import Cards from "@/components/cinema/cardFilme";
import Footer from "@/components/cinema/footer";

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header />
      <Text style={estilo.servico}>Filmes em cartaz</Text>
      {/* nome, genero, duracao, horario, disponibilidade, */}

      {/*card 1*/}
      <Cards
        imagem={require("@/assets/images/cavFilme.jpg")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 20:00"
        disponibilidade={true}
      />
      {/*card 2*/}
      <Cards
        imagem={require("@/assets/images/cavFilme.jpg")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 20:00"
        disponibilidade={true}
      />
      {/*card 3*/}
      <Cards
        imagem={require("@/assets/images/cavFilme.jpg")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 20:00"
        disponibilidade={true}
      />
      {/*card 4*/}
      <Cards
        imagem={require("@/assets/images/cavFilme.jpg")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 20:00"
        disponibilidade={true}
      />

      <Footer />
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#040D07",
    padding: 20,
  },
  conteudo: {
    padding: 20,
  },
  servico: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E6FFE9",
    marginTop: 28,
    textAlign: "center",
  },
});
