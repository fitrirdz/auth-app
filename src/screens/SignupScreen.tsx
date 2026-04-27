import { useState } from 'react';
import { Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { RootStackParamList } from '../navigation/AppNavigator';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '../utils/validation';

type SignupScreenProps = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export default function SignupScreen({ navigation }: SignupScreenProps) {
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const validate = () => {
    const newErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };

    setErrors(newErrors);

    return (
      !newErrors.name &&
      !newErrors.email &&
      !newErrors.password &&
      !newErrors.confirmPassword
    );
  };

  const handleSignup = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      await new Promise((res) => setTimeout(res, 600)); // simulate API
      await signup(name, email, password);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Signup failed';
      setErrors((prev) => ({
        ...prev,
        email: message,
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
        Create Account ✨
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
        Sign up to get started
      </Text>

      <Input
        placeholder='Name'
        value={name}
        onChangeText={setName}
        error={errors.name}
      />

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

      <Input
        placeholder='Verify Password'
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        error={errors.confirmPassword}
      />

      <Button title='Signup' onPress={handleSignup} loading={loading} />

      <Button
        title='Go to Login'
        variant='secondary'
        onPress={() => navigation.navigate('Login')}
      />
    </Container>
  );
}
