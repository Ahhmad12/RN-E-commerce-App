import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SCREENS } from '../constants/navigation';
import { COLORS } from '../constants/theme';
import type { RootStackParamList } from './types';
import { ProductListScreen } from '../screens/productList/ProductListScreen';
import { ProductDetailScreen } from '../screens/productDetail/ProductDetailScreen';
import { CartScreen } from '../screens/cart/CartScreen';
import { CheckoutScreen } from '../screens/checkout/CheckoutScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.textPrimary,
    border: COLORS.border,
    primary: COLORS.accent,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName={SCREENS.PRODUCT_LIST}
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.surface },
          headerTintColor: COLORS.textPrimary,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: COLORS.background },
        }}>
        <Stack.Screen
          name={SCREENS.PRODUCT_LIST}
          component={ProductListScreen}
          options={{ title: 'Shop' }}
        />
        <Stack.Screen
          name={SCREENS.PRODUCT_DETAIL}
          component={ProductDetailScreen}
          options={{ title: 'Product' }}
        />
        <Stack.Screen
          name={SCREENS.CART}
          component={CartScreen}
          options={{ title: 'Cart' }}
        />
        <Stack.Screen
          name={SCREENS.CHECKOUT}
          component={CheckoutScreen}
          options={{ title: 'Checkout' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
