import { useState } from 'react';
import { Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function SignupScreen({ navigation }: any) {
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  });

  const validate = () => {
    const newErrors = {
      name: '',
      email: '',
      password: '',
    };

    if (!name) newErrors.name = 'Name is required';

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!email.includes('@')) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Minimum 6 characters';
    }

    setErrors(newErrors);

    return !newErrors.name && !newErrors.email && !newErrors.password;
  };

  const handleSignup = async () => {
    if (!validate()) return;

    await signup(name, email, password);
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

      <Button title='Signup' onPress={handleSignup} />

      <Button
        title='Go to Login'
        variant='secondary'
        onPress={() => navigation.navigate('Login')}
      />
    </Container>
  );
}
