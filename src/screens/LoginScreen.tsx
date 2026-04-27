import { useState } from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Input from '../components/Input';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import Button from '../components/Button';

export default function LoginScreen({ navigation }: any) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        setError('Please fill all fields');
        return;
      }

      await login(email, password);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <Container>
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: colors.text,
          marginBottom: spacing.lg,
          textAlign: 'center',
        }}
      >
        Login
      </Text>

      <Input placeholder='Email' value={email} onChangeText={setEmail} />

      <Input
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {error ? (
        <Text
          style={{
            color: colors.error,
            marginBottom: spacing.md,
            textAlign: 'center',
          }}
        >
          {error}
        </Text>
      ) : null}

      <Button title='Login' onPress={handleLogin} />

      <View style={{ marginTop: spacing.md }}>
        <Button
          title='Go to Signup'
          variant='secondary'
          onPress={() => navigation.navigate('Signup')}
        />
      </View>
    </Container>
  );
}
