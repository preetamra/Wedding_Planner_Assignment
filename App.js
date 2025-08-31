import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SignUpScreen from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ChecklistScreen from './src/screens/ChecklistScreen';
import VenueListScreen from './src/screens/VenueListScreen';
import BudgetCalculatorScreen from './src/screens/BudgetCalculatorScreen';
import GuestListScreen from './src/screens/GuestListScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SignUp"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f8f4f4',
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Create Account' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Dashboard' }} />
        <Stack.Screen name="Checklist" component={ChecklistScreen} options={{ title: 'Wedding Checklist' }} />
        <Stack.Screen name="Venues" component={VenueListScreen} options={{ title: 'Find a Venue' }} />
        <Stack.Screen name="Budget" component={BudgetCalculatorScreen} options={{ title: 'Budget Calculator' }} />
        <Stack.Screen name="Guests" component={GuestListScreen} options={{ title: 'Guest List' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;