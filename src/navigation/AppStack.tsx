import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MenuScreen from '../screens/MenuScreen/MenuScreen';
import CartScreen from '../screens/CartScreen/CartScreen';

export type StackParamList = {
  Home: undefined;
  Cart: undefined;
};

const Stack = createStackNavigator<StackParamList>();

const AppStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={MenuScreen}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
      />
    </Stack.Navigator>
  );
};

export default AppStack;
