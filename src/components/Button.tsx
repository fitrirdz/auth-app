import { TouchableOpacity, Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export default function Button({ title, onPress, variant = 'primary' }: Props) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: isPrimary ? colors.primary : colors.white,
        padding: spacing.md,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: isPrimary ? 0 : 1,
        borderColor: colors.border,
        marginBottom: spacing.sm,
      }}
    >
      <Text
        style={{
          color: isPrimary ? colors.white : colors.text,
          fontWeight: '600',
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
