import { useContext, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { AuthContext } from '../AuthContext';
import { createUser } from '../util/Auth';
import { ulozProfil } from '../util/databases';
import { prelozChybu } from '../util/Chyby';

export default function SignUpScreen() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);
  const [meno, setMeno] = useState('');
  const [email, setEmail] = useState('');
  const [heslo, setHeslo] = useState('');
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function registruj() {
    const cistyEmail = email.trim().toLowerCase();
    if (!cistyEmail.includes('@') || heslo.length < 6) {
      setChyba('Zadaj platný e-mail a heslo aspoň 6 znakov.');
      return;
    }
    setChyba(null);
    setNacitava(true);
    try {
      const data = await createUser(cistyEmail, heslo);
      await ulozProfil(data.localId, data.idToken, {
        meno: meno.trim(),
        email: cistyEmail,
        vytvorene: new Date().toISOString(),
      });
      authenticate(data);
    } catch (e) {
      console.log('CHYBA:', e.message);
      setChyba(prelozChybu(e.message));
      setNacitava(false);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Registrácia</Text>
      <TextInput style={s} placeholder="Meno" value={meno} onChangeText={setMeno} />
      <TextInput style={s} placeholder="E-mail" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={s} placeholder="Heslo" value={heslo} onChangeText={setHeslo} secureTextEntry />
      {chyba && <Text style={{ color: 'red' }}>{chyba}</Text>}
      <Button onPress={registruj} disabled={nacitava}>
        {nacitava ? 'Vytváram účet…' : 'Zaregistrovať sa'}
      </Button>
      <Button onPress={() => navigation.goBack()}>Späť</Button>
    </View>
  );
}

const s = { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 };