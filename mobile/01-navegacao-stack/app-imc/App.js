import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import ResultadoScreen from './src/screens/ResultadoScreen';
import TabelaScreen from './src/screens/TabelaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#5E35B1' },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Calculadora de IMC' }} />
        <Stack.Screen name="Resultado" component={ResultadoScreen} options={{ title: 'Seu resultado' }} />
        <Stack.Screen name="Tabela" component={TabelaScreen} options={{ title: 'Tabela do IMC' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
