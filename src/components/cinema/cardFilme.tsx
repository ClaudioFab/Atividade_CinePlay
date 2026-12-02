import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";

type ServiceProps = {
  imagem: ImageSourcePropType;
  nome: string;
  genero: string;
  duracao: number;
  horario: string;
  disponibilidade: boolean;
  avaliacao: number;
};

export default function CardFilme({ imagem, nome, genero, duracao, horario, disponibilidade, avaliacao }: ServiceProps) {
  return (
    <View style={estilo.card}>
      <Image source={imagem} style={estilo.imagem} />

      {/*Segunda view para alinhar texto*/}
      <View style={estilo.info}>

        <Text style={estilo.nome}>{nome}</Text>

        <Text style={estilo.genero}>Gênero: {genero}</Text>

        <Text style={estilo.duracao}>Duração: {duracao} min</Text>

        <Text style={estilo.horario}>Horário: {horario}</Text>


        {/* Avaliação de estrelas */}
        <Text style={estilo.avaliacao}>Avaliação: {" "}
          {"★".repeat(avaliacao)}
          {"☆".repeat(5 - avaliacao)}
          {" "}= {avaliacao}
        </Text>

        <Text
          style={[
            estilo.disponibilidade,
            { color: disponibilidade ? "#00FF41" : "#FF4D4D" },
          ]}
        >
          {disponibilidade ? "Ingressos disponíveis" : "Sessão esgotada"}
        </Text>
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
});
