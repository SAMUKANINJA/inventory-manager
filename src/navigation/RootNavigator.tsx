import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  ProductsListScreen,
  ProductDetailsScreen,
  ProductFormScreen,
} from '../screens';
import { RootStackParamList } from '../types';
import { colors } from '../theme';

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
          headerTintColor: colors.primary,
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
            headerShown: false,
            title: 'Produtos',
          }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={{
            headerShown: false,
            title: 'Detalhes do Produto',
          }}
        />
        <Stack.Screen
          name="CreateProduct"
          component={ProductFormScreen}
          options={{
            headerShown: false,
            title: 'Novo Produto',
          }}
        />
        <Stack.Screen
          name="EditProduct"
          component={ProductFormScreen}
          options={{
            headerShown: false,
            title: 'Editar Produto',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
