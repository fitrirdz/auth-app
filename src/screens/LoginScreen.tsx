import { useState } from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { validateEmail } from '../utils/validation';
import { RootStackParamList } from '../navigation/AppNavigator';

type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const validate = () => {
    const newErrors = {
      email: validateEmail(email),
      password: password ? '' : 'Password is required',
    };

    setErrors(newErrors);

    return !newErrors.email && !newErrors.password;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      await new Promise((res) => setTimeout(res, 600)); // simulate API
      await login(email, password);
    } catch {
      setErrors((prev) => ({
        ...prev,
        password: 'Invalid email or password',
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Text
        style={{
          fontSize: 26,
          fontFamily: 'Inter_700Bold',
          color: colors.text,
          marginBottom: spacing.lg,
          textAlign: 'center',
        }}
      >
        Welcome Back 👋
      </Text>

      <Text
        style={{
          fontSize: 14,
          fontFamily: 'Inter_400Regular',
          color: '#6B7280',
          textAlign: 'center',
          marginBottom: spacing.lg,
        }}
      >
        Please login to continue
      </Text>

      <Input
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />

      <Input
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={errors.password}
      />

      <Button title='Login' onPress={handleLogin} loading={loading} />

      <Button
        title='Go to Signup'
        variant='secondary'
        onPress={() => navigation.navigate('Signup')}
      />
    </Container>
  );
}
