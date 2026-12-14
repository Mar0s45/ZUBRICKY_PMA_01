import { useContext, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { AuthContext } from '../AuthContext';
import { login } from '../util/Auth';
import { prelozChybu } from '../util/Chyby';

export default function SignInScreen() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [heslo, setHeslo] = useState('');
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function prihlas() {
    setChyba(null);
    setNacitava(true);
    try {
      const data = await login(email.trim().toLowerCase(), heslo);
      authenticate(data); // no navigate('Home')
    } catch (e) {
      setChyba(prelozChybu(e.message));
      setNacitava(false);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Prihlásenie</Text>
      <TextInput style={s} placeholder="E-mail" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={s} placeholder="Heslo" value={heslo} onChangeText={setHeslo} secureTextEntry />
      {chyba && <Text style={{ color: 'red' }}>{chyba}</Text>}
      <Button onPress={prihlas} disabled={nacitava}>
        {nacitava ? 'Prihlasujem…' : 'Prihlásiť sa'}
      </Button>
      <Button onPress={() => navigation.navigate('SignUp')}>Nemám účet</Button>
    </View>
  );
}

const s = { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 };