import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthContextProvider, { AuthContext } from './src/context/AuthContext';
import HomeScreen from './src/context/screens/home';
import SignInScreen from './src/context/screens/SignIn';
import SignUpScreen from './src/context/screens/SignUp';
import WelcomeScreen from './src/context/screens/Welcome';

const Stack = createNativeStackNavigator();

function RootStack({ isSignedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
      {isSignedIn ? (
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Domov' }} />
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: 'Vitaj' }} />
          <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Prihlásenie' }} />
          <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Registrácia' }} />
        </>
      )}
    </Stack.Navigator>
  );
}

function Navigation() {
  const { isAuthenticated } = useContext(AuthContext);
  return (
    <NavigationContainer>
      <RootStack isSignedIn={isAuthenticated} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthContextProvider>
      <Navigation />
    </AuthContextProvider>
  );
}