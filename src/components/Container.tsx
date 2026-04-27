import { View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { LinearGradient } from 'expo-linear-gradient';

export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <LinearGradient
      colors={['#eef2ff', '#717cfc']}
      style={{
        flex: 1,
        padding: spacing.md,
        justifyContent: 'center',
      }}
    >
      <View>{children}</View>
    </LinearGradient>
  );
}
