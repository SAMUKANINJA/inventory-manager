import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  ProductsListScreen,
  ProductDetailsScreen,
  ProductFormScreen,
} from '../screens';
import { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root Navigator - Manages the navigation stack for the entire app
 */
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          headerTintColor: '#007AFF',
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
          },
        }}
      >
        <Stack.Screen
          name="ProductsList"
          component={ProductsListScreen}
          options={{
            headerShown: false, // Custom header in the screen itself
            title: 'Produtos',
          }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={{
            title: 'Detalhes do Produto',
            headerBackTitle: 'Voltar',
          }}
        />
        <Stack.Screen
          name="CreateProduct"
          component={ProductFormScreen}
          options={{
            title: 'Novo Produto',
            headerBackTitle: 'Cancelar',
          }}
        />
        <Stack.Screen
          name="EditProduct"
          component={ProductFormScreen}
          options={{
            title: 'Editar Produto',
            headerBackTitle: 'Cancelar',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
