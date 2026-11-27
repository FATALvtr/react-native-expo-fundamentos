import { StyleSheet, Text, View } from 'react-native';

export default function Service(){
    return(
        <View style={styles.card}>
            <Text style={styles.titulo}>
                Desenvolvimento de Sistemas
            </Text>
            <Text style={styles.descricao}>
                Criamos soluções digitais para empresas que desejam modernizar seus processos.
            </Text><br />
            {/* <Image source={require('@/assets/IMG/Modernizacao.png')}
              style={styles.logo}/> */}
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
logo: {
        width: 500,
        height: 300,
        borderRadius: 5,
        alignSelf: 'center'
    },
});