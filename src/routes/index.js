import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Feather } from '@react-native-vector-icons/feather';

import Home from '../pages/Home'
import CalculoIMC from '../pages/CalculoIMC';
import StackRoutes from './stackRoute';

const Tab = createBottomTabNavigator()

export default function Routes() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarHideOnKeyboard: true,
            }
            }
        >
            <Tab.Screen
                name='Home'
                component={Home}
                options={{
                    tabBarIcon: ({ color, size }) => {
                        return (
                            <Feather name='home'
                                color={color} size={size} />
                        )
                    }
                }}
            />
            <Tab.Screen
                name='Calcular'
                component={StackRoutes}
                options={{
                    tabBarIcon: ({ color, size }) => {
                        return (
                            <Feather name='heart'
                                color={color} size={size} />
                        )
                    }
                }}
            />
        </Tab.Navigator >
    )
}