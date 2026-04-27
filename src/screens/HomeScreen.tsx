import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <Container>
      <View
        style={{
          backgroundColor: colors.white,
          padding: spacing.lg,
          borderRadius: 12,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: colors.text,
            marginBottom: spacing.sm,
          }}
        >
          Welcome 👋
        </Text>

        <Text style={{ color: colors.text, marginBottom: spacing.sm }}>
          Name: {user?.name}
        </Text>

        <Text style={{ color: colors.text, marginBottom: spacing.lg }}>
          Email: {user?.email}
        </Text>

        <Button title='Logout' onPress={logout} />
      </View>
    </Container>
  );
}
