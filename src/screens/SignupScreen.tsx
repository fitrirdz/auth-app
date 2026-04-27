import { useState } from 'react';
import { Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '../utils/validation';

export default function SignupScreen({ navigation }: any) {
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
      // optional delay to simulate real API loading --- IGNORE ---
      await new Promise((res) => setTimeout(res, 600));

      await signup(name, email, password);
    } catch (e: any) {
      setErrors((prev) => ({
        ...prev,
        email: e.message,
      }));
    } finally {
      setLoading(false);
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
        Signup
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
