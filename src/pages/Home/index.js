import { StyleSheet, Text, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from 'react-native-paper';

export default function Home() {
    const navigation = useNavigation()

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo à Calculadora de IMC</Text>

            <Image
                source={require('../../../assets/body.png')}
                style={styles.capa}
            />

            <Text style={styles.subtitle}>
                Descubra seu índice de Massa Corporal de forma rápida e fácil.
            </Text>

            <Button
                icon="arrow-right"
                mode="contained"
                onPress={() => navigation.navigate('Calcular')}
                style={styles.button}
                buttonColor='#031cfcff'
                textColor='#FFF'
            >
                Começar
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
    },
    capa: {
        width: 300,
        height: 300,
        marginBottom: 20,
        borderRadius: 15,
    },
    button: {
        width: '60%',
        borderRadius: 25,
        paddingVertical: 8
    },
});