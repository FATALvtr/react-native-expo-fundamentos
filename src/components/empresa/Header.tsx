import { StyleSheet, Text, View } from 'react-native';

type HeaderProps ={
  nome: string,
  slogan: string
}

export default function Header(props:HeaderProps){
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>
                {props.nome}
            </Text>
            <Text style={styles.subtitulo}>
                {props.nome}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#00C853',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    margin: 30,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 8,
    textAlign: 'center',
  },
});