import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text } from 'react-native';

import Footer from '@/components/empresa/Footer';
import Header from '@/components/empresa/Header';
import Service from '@/components/empresa/Service';
import Img from '@/components/imagem';

const servicos = [
    {
        id: 1,
        titulo: "Desenvolvimento de Sistemas",
        descricao: "Sistemas personalizados para empresas.",
        preco: 1500,
    },
    {
        id: 2,
        titulo: "Suporte Tecnico",
        descricao: "Conecte-se com os nossos melhores tecnicos pra esclarecer duvidas, resolver ploblemas tecnicos e retornar FeedBacks aos nossos serviços.",
        preco: 50,
    },
    {
        id: 3,
        titulo: "Pentest",
        descricao: "Teste de invação ao sistema em ambiente seguro com relatorio final.",
        preco: 5000,
    },
    {
        id: 4,
        titulo: "Web Designer",
        descricao: "Centralizar Divs",
        preco: 15000,
    },

]

export default function HomeScreen() {
    return (
        <ScrollView style={[styles.fundoGradiente]}>
            <LinearGradient
                colors={['#00120A', '#008F3D', '#39FF14']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.fundoGradiente}>
                <Header />
                <Img endereco={require('@/assets/IMG/Modernizacao.png')} />
                <Text style={styles.secao}>
                    Nossos Serviços
                </Text>
                {servicos.map((servico) => (
                    <Service
                        key={servico.id}
                        titulo={servico.titulo}
                        descricao={servico.descricao}
                        preco={servico.preco}/>
                    ))}

                <Footer />
            </LinearGradient>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    secao: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
        marginTop: 28,
        padding: 20,
        textAlign: 'center'
    },
    fundoGradiente: {
        flex: 1,
    },
});
