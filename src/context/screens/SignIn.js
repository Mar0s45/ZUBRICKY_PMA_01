import { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../AuthContext';

export default function SignInScreen() {
  const { signIn } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text>Sign in screen</Text>
      <Button title="Sign in" onPress={signIn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});