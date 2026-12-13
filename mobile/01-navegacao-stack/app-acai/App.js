import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import CardapioScreen from './src/screens/CardapioScreen';
import MontarPedidoScreen from './src/screens/MontarPedidoScreen';
import ResumoScreen from './src/screens/ResumoScreen';
import ConfirmadoScreen from './src/screens/ConfirmadoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Cardapio"
        screenOptions={{
          headerStyle: { backgroundColor: '#6A1B9A' },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Cardapio" component={CardapioScreen} options={{ title: 'Açaí do Campus' }} />
        <Stack.Screen name="MontarPedido" component={MontarPedidoScreen} options={{ title: 'Montar Pedido' }} />
        <Stack.Screen name="Resumo" component={ResumoScreen} options={{ title: 'Resumo do Pedido' }} />
        <Stack.Screen name="Confirmado" component={ConfirmadoScreen} options={{ title: 'Pedido Confirmado' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
