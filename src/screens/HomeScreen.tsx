import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <Container>
      <View
        style={{
          alignItems: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <Ionicons
          name='happy-outline'
          size={64}
          color={colors.primary}
          style={{ marginBottom: spacing.sm }}
        />

        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            color: colors.text,
          }}
        >
          Welcome 👋
        </Text>
      </View>

      <View
        style={{
          backgroundColor: colors.white,
          padding: spacing.lg,
          borderRadius: 16,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 4,
          marginBottom: spacing.lg,
        }}
      >
        <Text
          style={{
            color: colors.text,
            marginBottom: spacing.sm,
            fontWeight: '600',
          }}
        >
          Name
        </Text>

        <Text
          style={{
            color: colors.text,
            marginBottom: spacing.md,
          }}
        >
          {user?.name}
        </Text>

        <Text
          style={{
            color: colors.text,
            marginBottom: spacing.sm,
            fontWeight: '600',
          }}
        >
          Email
        </Text>

        <Text style={{ color: colors.text }}>{user?.email}</Text>
      </View>

      <Button title='Logout' onPress={logout} />
    </Container>
  );
}
