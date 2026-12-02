//Importação de recursos
import { StyleSheet, Text, View, ScrollView } from "react-native";

import Header from "@/components/cinema/header";
import CardFilme from "@/components/cinema/cardFilme";
import Footer from "@/components/cinema/footer";


//-------------------------------------------------------------------
//Informações de variaveis para cards de filmes
const filme1 = {
  imagem: require("@/assets/images/cavaleirosFilme.png"),
  nome: "Os Cavaleiros do Zodíaco – A Batalha dos Deuses",
  genero: "Animação - Ação - Aventura",
  duracao: 45,
  horario: "18:00 - 18:50",
  disponibilidade: true,
  avaliacao: 3,
  trailer: "https://www.youtube.com/watch?v=rPboqSA1a5I",
};
const filme2 = {
  imagem: require("@/assets/images/matrixFilme.png"),
  nome: "Matrix",
  genero: "Ficção Científica - Ação",
  duracao: 136,
  horario: "19:00 - 21:16",
  disponibilidade: false,
  avaliacao: 4,
  trailer: "https://www.youtube.com/watch?v=2KnZac176Hs",
};

const filme3 = {
  imagem: require("@/assets/images/bladeRunFilme.png"),
  nome: "Blade Runner 2049",
  genero: "Ficção Científica - Drama - Suspense",
  duracao: 164,
  horario: "20:00 - 22:44",
  disponibilidade: true,
  avaliacao: 4,
  trailer: "https://www.youtube.com/watch?v=okJdrvOdZFI",
};

const filme4 = {
  imagem: require("@/assets/images/starwarsFilme.png"),
  nome: "Star Wars: O Despertar da Força",
  genero: "Fantasia - Ação - Aventura",
  duracao: 138,
  horario: "18:00 - 20:18",
  disponibilidade: false,
  avaliacao: 4,
  trailer: "https://www.youtube.com/watch?v=c9Bv1wcmcNA",
};
//-------------------------------------------------------------------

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
      <CardFilme
        imagem={filme1.imagem}
        nome={filme1.nome}
        genero={filme1.genero}
        duracao={filme1.duracao}
        horario={filme1.horario}
        avaliacao={filme1.avaliacao}
        disponibilidade={filme1.disponibilidade}
        trailer={filme1.trailer}
      />

      {/*card 2*/}
      <CardFilme
        imagem={filme2.imagem}
        nome={filme2.nome}
        genero={filme2.genero}
        duracao={filme2.duracao}
        horario={filme2.horario}
        avaliacao={filme2.avaliacao}
        disponibilidade={filme2.disponibilidade}
        trailer={filme2.trailer}
      />

      {/*card 3*/}
      <CardFilme
        imagem={filme3.imagem}
        nome={filme3.nome}
        genero={filme3.genero}
        duracao={filme3.duracao}
        horario={filme3.horario}
        avaliacao={filme3.avaliacao}
        disponibilidade={filme3.disponibilidade}
        trailer={filme3.trailer}
      />

      {/*card 4*/}
      <CardFilme
        imagem={filme4.imagem}
        nome={filme4.nome}
        genero={filme4.genero}
        duracao={filme4.duracao}
        horario={filme4.horario}
        avaliacao={filme4.avaliacao}
        disponibilidade={filme4.disponibilidade}
        trailer={filme4.trailer}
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
