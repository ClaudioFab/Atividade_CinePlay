import { StyleSheet, Text, View } from "react-native";

type ServiceProps = {
  nome: string;
  genero: string;
  duracao: string;
  horario: string;
  disponibilidade: string;
};

export default function Service({
  nome,
  genero,
  duracao,
  horario,
  disponibilidade,
}: ServiceProps) {
  return (
    <View style={estilo.card}>
        
      <Text style={estilo.nome}>{nome}</Text>

      <Text style={estilo.genero}>{genero}</Text>

      <Text style={estilo.duracao}>{duracao}</Text>

      <Text style={estilo.horario}>{horario}</Text>

      <Text style={estilo.disponibilidade}>{disponibilidade}</Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  card: {
    backgroundColor: "#09090a",
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#8d8e8f",
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  genero: {
    fontSize: 15,
    color: "#888887",
    lineHeight: 23,
  },
  duracao: {
    fontSize: 15,
    color: "#888887",
    lineHeight: 23,
  },
  horario: {
    fontSize: 15,
    color: "#888887",
    lineHeight: 23,
  },
  disponibilidade: {
    fontSize: 15,
    color: "#888887",
    lineHeight: 23,
  },
  //   preco: {
  //     fontSize: 18,
  //     color: "#15803d",
  //     lineHeight: 23,
  //     fontWeight: "bold",
  //   },
});
