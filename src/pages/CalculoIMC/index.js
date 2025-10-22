import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Button, TextInput, Text, Card } from 'react-native-paper';

export default function CalculoIMC() {
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [classificacao, setClassificacao] = useState('');
    const [imc, setImc] = useState(null);

    function calcularIMC() {
        const pesoNum = parseFloat(peso.replace(',', '.'));
        const alturaNum = parseFloat(altura.replace(',', '.'));

        if (!pesoNum || !alturaNum) {
            setClassificacao('Preencha os campos corretamente!');
            setImc(null);
            return;
        }

        const valorIMC = pesoNum / (alturaNum * alturaNum);
        setImc(valorIMC.toFixed(1));

        if (valorIMC < 18.5) setClassificacao('Magreza');
        else if (valorIMC <= 24.9) setClassificacao('Normal');
        else if (valorIMC <= 29.9) setClassificacao('Sobrepeso');
        else if (valorIMC <= 39.9) setClassificacao('Obesidade');
        else setClassificacao('Obesidade Grave');
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora de IMC</Text>

            <Text style={styles.subtitle}>
                Insira seu peso e altura para calcular o Índice de Massa Corporal.
            </Text>

            <Card style={styles.card}>
                <Card.Content>
                    <TextInput
                        label="Peso (kg)"
                        mode="outlined"
                        keyboardType="numeric"
                        value={peso}
                        onChangeText={setPeso}
                        style={styles.input}
                    />
                    <TextInput
                        label="Altura (m)"
                        mode="outlined"
                        keyboardType="numeric"
                        value={altura}
                        onChangeText={setAltura}
                        style={styles.input}
                    />

                    <Button
                        mode="contained"
                        onPress={calcularIMC}
                        style={styles.button}
                        buttonColor="#007AFF"
                    >
                        CALCULAR
                    </Button>

                    {classificacao ? (
                        <View style={styles.resultContainer}>
                            {imc && <Text style={styles.resultText}>IMC: {imc}</Text>}
                            <Text style={styles.resultClass}>{classificacao}</Text>
                        </View>
                    ) : null}
                </Card.Content>
            </Card>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FB',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E1E1E',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 14,
        color: '#6C757D',
        textAlign: 'center',
        marginBottom: 20,
    },
    image: {
        width: 160,
        height: 160,
        marginBottom: 10,
    },
    card: {
        width: '100%',
        borderRadius: 12,
        backgroundColor: '#FFF',
        elevation: 4,
        paddingVertical: 10,
    },
    input: {
        marginBottom: 12,
    },
    button: {
        marginTop: 8,
        paddingVertical: 6,
    },
    resultContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    resultText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    resultClass: {
        fontSize: 16,
        color: '#333',
    },
});
