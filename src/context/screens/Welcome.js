import { View, Text } from 'react-native';
import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Vitaj!</Text>
      <Button onPress={() => navigation.navigate('SignIn')}>Prihlásiť sa</Button>
      <Button onPress={() => navigation.navigate('SignUp')}>Registrácia</Button>
    </View>
  );
}