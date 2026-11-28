import { StyleSheet, Text, View } from 'react-native';
type ServiceProps = {
  titulo: string,
  descricao: string,
  preco: number
}

export default function Service({titulo,descricao,preco}:ServiceProps){
    return(
        <View style={styles.card}>
            <Text style={styles.titulo}>
              {titulo}
            </Text><br />
            <Text style={styles.descricao}>
                {descricao}
            </Text><br />
            <Text style={styles.preco}>
                A partir de R${preco.toFixed(2)}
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
    color: '#464646',
    lineHeight: 23,
    textAlign: 'center'
  },
logo: {
      width: 500,
      height: 300,
      borderRadius: 5,
      alignSelf: 'center'
    },
preco: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#15803d',
    lineHeight: 23,
    textAlign: 'center'
  },
});