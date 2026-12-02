import { ImageSourcePropType, StyleSheet, Text, View } from "react-native";

import Images from "@/components/cinema/images";

type ServiceProps = {
  imagem: ImageSourcePropType;
  nome: string;
  genero: string;
  duracao: number;
  horario: string;
  disponibilidade: boolean;
};

export default function Service({
  imagem,
  nome,
  genero,
  duracao,
  horario,
  disponibilidade,
}: ServiceProps) {
  return (
    <View style={estilo.card}>
      <Images endereco={imagem} />

      {/*Segunda view para alinhar texto*/}
      <View style={estilo.info}>
        <Text style={estilo.nome}>{nome}</Text>
        <Text style={estilo.genero}>Gênero: {genero}</Text>
        <Text style={estilo.duracao}>{duracao} min</Text>
        <Text style={estilo.horario}>Horário: {horario}</Text>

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
    alignItems: "center",
    backgroundColor: "#0B140E",
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "rgba(0, 255, 65, 0.3)",
    overflow: "hidden",
  },
  info: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 6,
  },
  genero: {
    fontSize: 15,
    color: "#A3B8A8",
    lineHeight: 22,
  },
  duracao: {
    fontSize: 15,
    color: "#A3B8A8",
    lineHeight: 22,
  },
  horario: {
    fontSize: 15,
    color: "#A3B8A8",
    lineHeight: 22,
  },
  disponibilidade: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 4,
    lineHeight: 22,
  },
});
