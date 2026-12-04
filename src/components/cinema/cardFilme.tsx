import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  Pressable,
  Linking,
} from "react-native";

type ServiceProps = {
  imagem: ImageSourcePropType;
  nome: string;
  genero: string;
  duracao: number;
  horario: string;
  disponibilidade: boolean;
  avaliacao: number;
  trailer: string;
};

//Encurtado
// export default function CardFilme(props:CardFilme){

export default function CardFilme({
  imagem,
  nome,
  genero,
  duracao,
  horario,
  disponibilidade,
  avaliacao,
  trailer,
}: ServiceProps) {
  //--------------------------------------------------------------------------------
  //Exibir uma mensagem especial para filmes com ingressos esgotados.
  let mensagemAviso = null;

  if (!disponibilidade) {
    mensagemAviso = (
      <Text style={estilo.avisoEsgotado}>⚠️ Tente novamente mais tarde.</Text>
    );
  }
  //--------------------------------------------------------------------------------

  return (
    <View style={estilo.card}>
      <View style={estilo.colunaImagem}>
        <Image source={imagem} style={estilo.imagem} />

        <Pressable
          style={estilo.botaoTrailer}
          onPress={() => Linking.openURL(trailer)}
        >
          <Text style={estilo.textoBotao}>Ver o trailer</Text>
        </Pressable>
      </View>

      {/*Segunda view para alinhar texto*/}
      <View style={estilo.info}>
        <Text style={estilo.nome}>{nome}</Text>

        <Text style={estilo.genero}>Gênero: {genero}</Text>

        <Text style={estilo.duracao}>Duração: {duracao} min</Text>

        <Text style={estilo.horario}>Horário: {horario}</Text>

        {/* Avaliação de estrelas */}
        <Text style={estilo.avaliacao}>
          Avaliação: {"★".repeat(avaliacao)}
          {"☆".repeat(5 - avaliacao)}
        </Text>

        <Text
          style={[
            estilo.disponibilidade,
            { color: disponibilidade ? "#00FF41" : "#FF4D4D" },
          ]}
        >
          {disponibilidade ? "Ingressos disponíveis" : "Sessão esgotada"}
        </Text>

        {/*
        Exibe a variável na tela caso não seja null
        Exibir uma mensagem especial para filmes com ingressos esgotados.*/}
        {mensagemAviso}
      </View>
    </View>
  );
}

const estilo = StyleSheet.create({
  card: {
    flexDirection: "row", // Elementos lado a lado
    alignItems: "flex-start",
    backgroundColor: "#0B140E",
    padding: 15,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "rgba(0, 255, 65, 0.3)",
    overflow: "hidden",
  },

  imagem: {
    width: 100,
    height: 150,
    resizeMode: "contain",
    marginRight: 12,
  },

  info: {
    flex: 1,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginBottom: 6,
  },

  genero: {
    fontSize: 13,
    color: "#A3B8A8",
    lineHeight: 20,
  },

  duracao: {
    fontSize: 13,
    color: "#A3B8A8",
    lineHeight: 20,
  },

  horario: {
    fontSize: 13,
    color: "#A3B8A8",
    lineHeight: 20,
  },

  disponibilidade: {
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 4,
    lineHeight: 20,
  },

  avaliacao: {
    fontSize: 13,
    color: "#A3B8A8",
    lineHeight: 20,
  },
  botaoTrailer: {
    backgroundColor: "#0B140E",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#00FF41",
  },

  textoBotao: {
    color: "#00FF41",
    fontSize: 12,
    fontWeight: "bold",
  },
  colunaImagem: {
    alignItems: "center",
    marginRight: 12,
  },
  avisoEsgotado: {
    fontSize: 12,
    color: "#FF8080",
    marginTop: 2,
  },
});
