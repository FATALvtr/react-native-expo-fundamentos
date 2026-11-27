import { StyleSheet, Text, View } from 'react-native';

export default function Suporte(){
    return(
        <View style={styles.card}>
            <Text style={styles.titulo}>
                Suporte Tecnico
            </Text>
            <Text style={styles.descricao}>
                Conecte-se com os nossos melhores tecnicos pra esclarecer duvidas, resolver ploblemas tecnicos e retornar FeedBacks aos nossos serviços.
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#eafff3',
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#008F3D',
    margin: 30,
    textAlign: 'center'
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center'
  },
descricao: {
    fontSize: 15,
    color: '#000000',
    lineHeight: 23,
    textAlign: 'center'
  },
});