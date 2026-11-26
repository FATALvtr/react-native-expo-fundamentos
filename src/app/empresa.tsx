import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
    return (

        <LinearGradient
            colors={['#10002b', '#240046', '#3c096c', '#5a189a', '#7b2cbf', '#9d4edd', '#c77dff', '#e0aaff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundoGradiente}>
            <View style={styles.conteudo}>
                <Image source={require('../../assets/IMG/inicial.png')}
                style={styles.logo}
                resizeMode='contain'/>

                <Text style={styles.titulo}>
                    FRAG MOVIE
                </Text>
                <Text style={styles.subtitulo}>
                    Seus melhores momentos estão aqui!
                </Text>
                <Text style={styles.servicos}>
                    Quem não é visto, não é lembrado... <br />
                    E no Frag Movie você é visto pela comunidade <br />
                    podendo compartilhar seus Melhores momentos. <br />
                    Comentar e avaliar os FRAG MOVIES da comunidade! <br />
                </Text>
            </View>
        </LinearGradient>

    );
}

const styles = StyleSheet.create({
    fundoGradiente: {
        flex: 1,
    },
    titulo: {
        fontSize: 30,
        color: '#e0aaff',
        textAlign: "center",
    },
    subtitulo: {
        fontSize: 16,
        color: '#ff9e00',
        textAlign: "center"
    },
    servicos: {
        fontSize: 13,
        color: '#c77dff',
        textAlign: "center",
        marginTop: 32,
        borderWidth: 2,          // Espessura da borda
        borderColor: '#830ec7',  // Cor da borda (combinando com seu subtítulo)
        borderRadius: 10,        // Cantos arredondados
        paddingVertical: 8,      // Espaço interno em cima e embaixo
        paddingHorizontal: 16,   // Espaço interno nas laterais
        marginBottom: 12
    },
    conteudo: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    logo: {
        width: 280,
        height: 160,
        borderRadius: 12,
        marginTop: -250,
        alignSelf: 'center',
    },
    // container:{
    //     flex: 1,
    //     backgroundColor:"#10002b",
    //     padding:24,
    // }

});