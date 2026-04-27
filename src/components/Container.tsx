import { View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function Container({ children }: any) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.md,
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}
