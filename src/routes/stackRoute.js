import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CalculoIMC from '../pages/CalculoIMC'


const Stack = createNativeStackNavigator()

export default function StackRoutes() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name='Calculadora IMC'
                component={CalculoIMC}
            />
        </Stack.Navigator>
    )
}