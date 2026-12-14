import { useContext, useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { Button } from '@react-navigation/elements';
import { AuthContext } from '../AuthContext';
import { nacitajProfil } from '../util/databases';

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    nacitajProfil(user.uid, user.token).then(setProfil).catch(logout);
  }, [user]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24 }}>Ahoj, {profil?.meno ?? '…'}</Text>
      <Text style={{ color: 'gray' }}>{user.email}</Text>
      <Button onPress={logout}>Odhlásiť sa</Button>
    </View>
  );
}