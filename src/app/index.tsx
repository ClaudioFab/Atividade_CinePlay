//Importação de recursos
import { StyleSheet, Text, View, ScrollView } from "react-native";

import Header from "@/components/cinema/header";
import Cards from "@/components/cinema/cardFilme";
import Footer from "@/components/cinema/footer";

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header />

      <Text style={estilo.boasVindas}>
        Bem-vindo ao CinePlay!
      </Text>

      {/* Linha divisora */}
      <View style={estilo.linha} />

      <Text style={estilo.servico}>Filmes em cartaz</Text>
      {/* nome, genero, duracao, horario, disponibilidade, */}

      {/*card 1*/}
      <Cards
        imagem={require("@/assets/images/cavaleirosFilme.png")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 18:50"
        disponibilidade={true}
      />

      {/*card 2*/}
      <Cards
        imagem={require("@/assets/images/matrixFilme.png")}
        nome="Matrix"
        genero="Ficção Científica - Ação"
        duracao={136}
        horario="19:00 - 21:16"
        disponibilidade={false}
      />

      {/*card 3*/}
      <Cards
        imagem={require("@/assets/images/bladeRunFilme.png")}
        nome="Blade Runner 2049"
        genero="Ficção Científica - Drama - Suspense"
        duracao={164}
        horario="20:00 - 22:44"
        disponibilidade={true}
      />

      {/*card 4*/}
      <Cards
        imagem={require("@/assets/images/starwarsFilme.png")}
        nome="Star Wars: O Despertar da Força"
        genero="Fantasia - Ação - Aventura"
        duracao={138}
        horario="18:00 - 20:18"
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
  boasVindas: {
    fontSize: 16,
    color: "#80FF9E",
    textAlign: "center",
    marginTop: 20,
  },

  //Linha divisora
  linha: {
    height: 1,
    backgroundColor: "#00FF41",
    marginTop: 15,
  },
});
