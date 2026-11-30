import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthContext } from './src/context/AuthContext';
import WelcomeScreen from './src/context/screens/Welcome';
import SignInScreen from './src/context/screens/SignIn';
import SignUpScreen from './src/context/screens/SignUp';
import HomeScreen from './src/context/screens/home';

const Stack = createNativeStackNavigator();

function RootStack({ isSignedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
      {isSignedIn ? (
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Move Atlas' }} />
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Sign in' }} />
          <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Create account' }} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  const auth = {
    signIn: () => setIsSignedIn(true),
    signOut: () => setIsSignedIn(false),
  };

  return (
    <AuthContext.Provider value={auth}>
      <NavigationContainer>
        <RootStack isSignedIn={isSignedIn} />
      </NavigationContainer>
    </AuthContext.Provider>
  );
}
