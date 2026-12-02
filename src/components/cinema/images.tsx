import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';

type ImageProps = {endereco: ImageSourcePropType};

export default function Img({endereco}:ImageProps ){
    return (
        <View>
            <Image style={estilo.imagem}
                source={endereco}
            />
        </View>
    );
}

const estilo = StyleSheet.create({
  imagem: {
    width: 200,
    height: 100,
    alignSelf: "center",
    resizeMode: "contain",
    marginTop: 10,
    marginLeft: 0,
  }
});
