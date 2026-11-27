import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text } from 'react-native';

import Footer from '@/components/empresa/Footer';
import Header from '@/components/empresa/Header';
import Service from '@/components/empresa/Service';
import Suporte from '@/components/empresa/Suporte';

export default function HomeScreen(){
    return(
        <ScrollView style={[styles.fundoGradiente]}>
            <LinearGradient
            colors={['#00120A', '#008F3D', '#39FF14']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundoGradiente}>
            <Header/>
            <Text style={styles.secao}>
              Nossos Serviços
              </Text>
            <Service/>
            <Suporte/>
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
