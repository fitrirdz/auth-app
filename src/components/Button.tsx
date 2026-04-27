import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
}: Props) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={{
        backgroundColor: isPrimary ? colors.primary : colors.white,
        padding: spacing.md,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: isPrimary ? 0 : 1,
        borderColor: colors.border,
        marginBottom: spacing.sm,
        opacity: loading ? 0.7 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? '#fff' : colors.text} />
      ) : (
        <Text
          style={{
            color: isPrimary ? colors.white : colors.text,
            fontWeight: '600',
          }}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
