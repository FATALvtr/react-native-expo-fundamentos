import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text } from 'react-native';

import Footer from '@/components/empresa/Footer';
import Header from '@/components/empresa/Header';
import Service from '@/components/empresa/Service';
import Img from '@/components/imagem';

export default function HomeScreen(){
    return(
        <ScrollView style={[styles.fundoGradiente]}>
            <LinearGradient
            colors={['#00120A', '#008F3D', '#39FF14']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundoGradiente}>
            <Header/>
            <Img endereco={require('@/assets/IMG/Modernizacao.png')}/>
            <Text style={styles.secao}>
              Nossos Serviços
              </Text>
            <Service titulo="Desenvolvimento de Sistemas" descricao="Criamos soluções digitais para empresas q desejam modernizar seus processos."preco={1000}/>
            <Service titulo="Suporte Tecnico" descricao="Conecte-se com os nossos melhores tecnicos pra esclarecer duvidas, resolver ploblemas tecnicos e retornar FeedBacks aos nossos serviços."preco={50}/>
            <Service titulo="Pentest" descricao="Teste de invação ao sistema em ambiente seguro com relatorio final."preco={5000}/>
            <Service titulo="Hardening" descricao="configurações e práticas aplicadas para reduzir vulnerabilidades, eliminar pontos de entrada não necessários e diminuir a superfície de ataque em seu sistema."preco={10000}/>
            <Footer/>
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
