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
      {/* Header Section */}
      <View
        style={{
          alignItems: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <Ionicons
          name='sparkles-outline'
          size={64}
          color={colors.primary}
          style={{ marginBottom: spacing.sm }}
        />

        <Text
          style={{
            fontSize: 26,
            fontFamily: 'Inter_700Bold',
            color: colors.text,
          }}
        >
          Hello, {user?.name} 👋
        </Text>

        <Text
          style={{
            fontSize: 14,
            fontFamily: 'Inter_400Regular',
            color: '#6B7280',
            marginTop: 4,
          }}
        >
          You are successfully logged in
        </Text>
      </View>

      {/* User Info Card */}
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
            fontFamily: 'Inter_600SemiBold',
            color: colors.text,
            marginBottom: spacing.sm,
          }}
        >
          Name
        </Text>

        <Text
          style={{
            fontFamily: 'Inter_400Regular',
            color: colors.text,
            marginBottom: spacing.md,
          }}
        >
          {user?.name}
        </Text>

        <Text
          style={{
            fontFamily: 'Inter_600SemiBold',
            color: colors.text,
            marginBottom: spacing.sm,
          }}
        >
          Email
        </Text>

        <Text
          style={{
            fontFamily: 'Inter_400Regular',
            color: colors.text,
          }}
        >
          {user?.email}
        </Text>
      </View>

      {/* Logout Button */}
      <Button title='Logout' onPress={logout} />
    </Container>
  );
}
