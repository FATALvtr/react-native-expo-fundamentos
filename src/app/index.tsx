import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Meu primeiro aplicativo
            </Text>
            <Text style={styles.descricao}>
                Desenvolvido com React Native.
            </Text>
            <Text style={styles.autor}>
                Curso Técnico em Desenvolvimento de Sistemas.
            </Text>
        </View>

    );
}

const styles = StyleSheet.create({
    titulo:{
        fontSize: 30,
        color: '#00257c',
        textAlign: "center"
    },
    descricao:{
        fontSize: 16,
        color: '#c08d00',
        textAlign: "center"
    },
    autor:{
        fontSize: 13,
        color: '#c90303',
        textAlign: "center",
        marginTop: 32
    },
    container:{
        flex: 1,
        backgroundColor:"#deefff",
        padding:24,
    }


});