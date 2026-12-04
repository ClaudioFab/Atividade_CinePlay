//Importação de recursos
import { StyleSheet, Text, View, ScrollView } from "react-native";

import Header from "@/components/cinema/header";
import CardFilme from "@/components/cinema/cardFilme";
import Footer from "@/components/cinema/footer";

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header />

      <Text style={estilo.boasVindas}>Bem-vindo ao CinePlay!</Text>

      {/* Linha divisora */}
      <View style={estilo.linha} />

      <Text style={estilo.servico}>Filmes em cartaz</Text>
      {/* nome, genero, duracao, horario, disponibilidade, */}

      {/*card 1*/}
      <CardFilme
        imagem={require("@/assets/images/cavaleirosFilme.png")}
        nome="Os Cavaleiros do Zodíaco – A Batalha dos Deuses"
        genero="Animação - Ação - Aventura"
        duracao={45}
        horario="18:00 - 18:50"
        avaliacao={3}
        disponibilidade={true}
        trailer="https://www.youtube.com/watch?v=rPboqSA1a5I"
      />

      {/*card 2*/}
      <CardFilme
        imagem={require("@/assets/images/matrixFilme.png")}
        nome="Matrix"
        genero="Ficção Científica - Ação"
        duracao={136}
        horario="19:00 - 21:16"
        avaliacao={4}
        disponibilidade={false}
        trailer="https://www.youtube.com/watch?v=2KnZac176Hs"
      />

      {/*card 3*/}
      <CardFilme
        imagem={require("@/assets/images/bladeRunFilme.png")}
        nome="Blade Runner 2049"
        genero="Ficção Científica - Drama - Suspense"
        duracao={164}
        horario="20:00 - 22:44"
        disponibilidade={true}
        avaliacao={4}
        trailer="https://www.youtube.com/watch?v=okJdrvOdZFI"
      />

      {/*card 4*/}
      <CardFilme
        imagem={require("@/assets/images/starwarsFilme.png")}
        nome="Star Wars: O Despertar da Força"
        genero="Fantasia - Ação - Aventura"
        duracao={138}
        horario="18:00 - 20:18"
        disponibilidade={false}
        avaliacao={4}
        trailer="https://www.youtube.com/watch?v=c9Bv1wcmcNA"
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
